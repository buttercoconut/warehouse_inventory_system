<template>
  <div class="dashboard">
    <h1>Warehouse Dashboard</h1>
    <InventoryList />
    <OrderForm />
  </div>
</template>

<script setup>
import InventoryList from '../components/InventoryList.vue'
import OrderForm from '../components/OrderForm.vue'
</script>

<style scoped>
dashboard {
  padding: 1rem;
}

h1 {
  margin-bottom: 1rem;
}
</style>
