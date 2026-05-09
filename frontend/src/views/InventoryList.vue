<template>
  <div>
    <h2>Inventory List</h2>
    <router-link to="/inventory/new">Add New Item</router-link>
    <ul>
      <li v-for="item in items" :key="item.id">
        <router-link :to="`/inventory/${item.id}`">{{ item.name }}</router-link> - {{ item.quantity }}
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'InventoryList',
  data() {
    return {
      items: []
    };
  },
  created() {
    axios.get('/api/inventory/')
      .then(res => this.items = res.data)
      .catch(err => console.error(err));
  }
};
</script>
