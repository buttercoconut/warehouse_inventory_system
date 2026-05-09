import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Adjust to your backend URL
  timeout: 5000
})

export default {
  getInventory() {
    return api.get('/inventory')
  },
  createOrder(order) {
    return api.post('/orders', order)
  }
}
