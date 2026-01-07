import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from '../src/App.vue'
import router from '../router'
import { useAuthStore } from '../src/stores/auth'
import './style.css'
const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const auth = useAuthStore()
auth.restore()  
app.mount('#app')
