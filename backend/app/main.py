# main.py
from fastapi import FastAPI
from .api.routes import router as api_router

app = FastAPI(title="Warehouse Inventory System API")

app.include_router(api_router)

# Startup event to create tables
from .core.database import engine, Base

@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
