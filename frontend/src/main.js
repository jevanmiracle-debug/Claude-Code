import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import SiteAnalysis from './views/SiteAnalysis.vue'

const routes = [
  {
    path: '/',
    redirect: '/new-analysis'
  },
  {
    path: '/new-analysis',
    component: SiteAnalysis
  },
  {
    path: '/dashboard',
    component: { template: '<div class="text-center py-12"><h1 class="text-3xl font-bold">Dashboard Coming Soon</h1><p class="text-gray-600 mt-2">Track your analyses and manage your account</p></div>' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
