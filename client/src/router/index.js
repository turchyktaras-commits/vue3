import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/',        component: () => import('../views/HomeView.vue'),     meta: { requiresAuth: true } },
  { path: '/profile', component: () => import('../views/ProfileView.vue'),  meta: { requiresAuth: true } },
  { path: '/about',   component: () => import('../views/AboutView.vue') },
  { path: '/login',   component: () => import('../views/LoginView.vue'),    meta: { guest: true } },
  { path: '/register',component: () => import('../views/RegisterView.vue'), meta: { guest: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated()) return '/login'
  if (to.meta.guest && auth.isAuthenticated()) return '/'
})

export default router
