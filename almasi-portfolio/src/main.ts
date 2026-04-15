import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(router)

// ✅ initialize AOS here
AOS.init({
  duration: 1000,
  once: true
})

app.mount('#app')