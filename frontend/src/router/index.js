import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import InventoryList from '../views/InventoryList.vue'
import InventoryForm from '../views/InventoryForm.vue'
import InventoryDetail from '../views/InventoryDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/inventory',
    name: 'InventoryList',
    component: InventoryList
  },
  {
    path: '/inventory/new',
    name: 'InventoryNew',
    component: InventoryForm
  },
  {
    path: '/inventory/:id',
    name: 'InventoryDetail',
    component: InventoryDetail
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
