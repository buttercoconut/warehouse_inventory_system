<template>
  <div>
    <h2>{{ item.name }}</h2>
    <p>Quantity: {{ item.quantity }}</p>
    <router-link to="/inventory">Back to list</router-link>
    <InventoryForm :initialData="item" />
  </div>
</template>

<script>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import InventoryForm from './InventoryForm.vue';
export default {
  name: 'InventoryDetail',
  components: { InventoryForm },
  setup() {
    const route = useRoute();
    const item = ref(null);
    onMounted(() => {
      axios.get(`/api/inventory/${route.params.id}/`)
        .then(res => item.value = res.data)
        .catch(err => console.error(err));
    });
    return { item };
  }
};
</script>
