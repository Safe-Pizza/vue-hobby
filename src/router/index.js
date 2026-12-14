import { createRouter, createWebHistory } from 'vue-router'
import StartView from '../views/StartView.vue'
import SpelView from '@/views/SpelView.vue'
import InfoView from '@/views/InfoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'start',
      component: StartView,
      meta: { banner: true },
    },
    {
      path: '/spel',
      name: 'spel',
      component: SpelView,
    },
    {
      path: '/info',
      name: 'info',
      component: InfoView,
    }
  ],
})

export default router
