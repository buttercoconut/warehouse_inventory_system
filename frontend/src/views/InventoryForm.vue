<template>
  <div>
    <form @submit.prevent="handleSubmit">
      <div>
        <label for="name">Name:</label>
        <input id="name" v-model="name" required />
      </div>
      <div>
        <label for="quantity">Quantity:</label>
        <input id="quantity" type="number" v-model.number="quantity" required />
      </div>
      <button type="submit">Save</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';
import { useRouter } from 'vue-router';
export default {
  name: 'InventoryForm',
  props: {
    initialData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      name: this.initialData.name || '',
      quantity: this.initialData.quantity || 0
    };
  },
  setup() {
    const router = useRouter();
    return { router };
  },
  methods: {
    async handleSubmit() {
      try {
        if (this.initialData.id) {
          await axios.put(`/api/inventory/${this.initialData.id}/`, {
            name: this.name,
            quantity: this.quantity
          });
        } else {
          await axios.post('/api/inventory/', {
            name: this.name,
            quantity: this.quantity
          });
        }
        this.router.push('/inventory');
      } catch (err) {
        console.error(err);
      }
    }
  }
};
</script>
