<template>
  <div class="inventory-list">
    <h2>Inventory Items</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Location</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.quantity }}</td>
          <td>{{ item.location }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const items = ref([])

const fetchInventory = async () => {
  try {
    const { data } = await api.getInventory()
    items.value = data
  } catch (err) {
    console.error('Failed to load inventory', err)
  }
}

onMounted(fetchInventory)
</script>

<style scoped>
.inventory-list {
  padding: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 0.5rem;
}

th {
  background-color: #f5f5f5;
}
</style>
