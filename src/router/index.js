import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/employee',
    name: 'employee',
   
    component: () => import(/* webpackChunkName: "about" */ '../views/employee.vue')
  },
  {
    path: '/AE',
    name: 'AddEmployee',
   
    component: () => import(/* webpackChunkName: "about" */ '../views/AddEmployee.vue')
  },
  {
    path: '/AEP',
    name: 'employee_crud',
   
    component: () => import(/* webpackChunkName: "about" */ '../views/Employee_crud.vue')
  },
  {
    path: '/PDED',
    name: 'product_edit',
   
    component: () => import(/* webpackChunkName: "about" */ '../views/product_edit.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
