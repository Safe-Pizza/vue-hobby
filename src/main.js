import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')

import { apiRequest } from '@/services/api'

apiRequest()
  .then((data) => console.log('Svar:', data))
  .catch((e) => console.error('Fel:', e))