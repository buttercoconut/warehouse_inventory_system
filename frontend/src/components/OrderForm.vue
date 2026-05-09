<template>
  <div class="order-form">
    <h2>Create Order</h2>
    <form @submit.prevent="submitOrder">
      <div>
        <label for="productId">Product ID:</label>
        <input id="productId" v-model="order.productId" required />
      </div>
      <div>
        <label for="quantity">Quantity:</label>
        <input id="quantity" type="number" v-model.number="order.quantity" required min="1" />
      </div>
      <button type="submit">Place Order</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import api from '../services/api'

const order = reactive({
  productId: '',
  quantity: 1
})

const submitOrder = async () => {
  try {
    await api.createOrder(order)
    alert('Order placed successfully!')
    order.productId = ''
    order.quantity = 1
  } catch (err) {
    console.error('Order failed', err)
    alert('Failed to place order')
  }
}
</script>

<style scoped>
.order-form {
  padding: 1rem;
}

form div {
  margin-bottom: 0.5rem;
}

label {
  display: inline-block;
  width: 80px;
}

input {
  padding: 0.25rem;
}

button {
  padding: 0.5rem 1rem;
}
</style>
