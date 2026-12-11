import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import auth from '../auth'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { requiresAuth: true } },
  { path: '/contacts', name: 'contacts', component: () => import('../views/ContactsView.vue') },
  { path: '/signup', name: 'signup', component: () => import('../views/SignUpView.vue') },
  { path: '/login', name: 'login', component: () => import('../views/LogInView.vue') },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth && !(await auth.authenticated())) {
    return { name: 'login' }
  }
})

export default router