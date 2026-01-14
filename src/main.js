import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/auth'
import { useDataStore } from './stores/data'
import './style.css'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

// 初始化认证状态和数据（不阻塞应用挂载）
const authStore = useAuthStore()
const dataStore = useDataStore()

// 立即挂载应用，让路由守卫处理认证初始化
app.mount('#app')

// 后台初始化认证和数据
authStore.initAuth().then(() => {
  dataStore.init()
}).catch(error => {
  console.error('Initialization error:', error)
})

