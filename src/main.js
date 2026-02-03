import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)


app.config.errorHandler = (error, vm, info) => {
  console.error('Vue error:', error)
  console.error('Component:', vm)
  console.error('Info:', info)
}

app.mount('#app')
