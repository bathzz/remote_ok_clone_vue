import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '@/layout/Homepage.vue'
import PostJobPage from '@/layout/PostJobPage.vue'
import LoginPage from '@/layout/LoginPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Homepage
    },
    {
      path: '/postJob',
      name: 'postJob',
      component: PostJobPage
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage
    }
  ]
})

export default router