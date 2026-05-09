# routes.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from ..core.database import get_session
from ..models import Product, Inventory, Order, OrderItem
from ..schemas import ProductCreate, Product, InventoryCreate, Inventory, OrderCreate, Order

router = APIRouter(prefix="/api", tags=["warehouse"])

# Product CRUD
@router.post("/products", response_model=Product)
async def create_product(product: ProductCreate, db: AsyncSession = Depends(get_session)):
    db_product = Product(**product.dict())
    db.add(db_product)
    await db.commit()
    await db.refresh(db_product)
    return db_product

# Inventory outbound logic
@router.post("/orders", response_model=Order)
async def create_order(order: OrderCreate, db: AsyncSession = Depends(get_session)):
    # Validate stock
    for item in order.items:
        stmt = select(Inventory).where(Inventory.product_id == item.product_id)
        result = await db.execute(stmt)
        inv = result.scalars().first()
        if not inv or inv.quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Insufficient stock for product {item.product_id}")
    # Deduct stock
    for item in order.items:
        stmt = update(Inventory).where(Inventory.product_id == item.product_id).values(
            quantity=Inventory.quantity - item.quantity
        )
        await db.execute(stmt)
    # Create order record
    db_order = Order(order_number=order.order_number, status="completed")
    db.add(db_order)
    await db.flush()  # get id
    for item in order.items:
        db_item = OrderItem(order_id=db_order.id, product_id=item.product_id, quantity=item.quantity)
        db.add(db_item)
    await db.commit()
    await db.refresh(db_order)
    return db_order

# Simple inventory list
@router.get("/inventories", response_model=list[Inventory])
async def list_inventories(db: AsyncSession = Depends(get_session)):
    result = await db.execute(select(Inventory))
    return result.scalars().all()
