import { createApp } from 'vue'
import App    from './App.vue'
import router from './router/index.js'
import { useAuth } from './stores/auth.js'
import './assets/base.css'

const app = createApp(App)
app.use(router)
app.mount('#app')

// Boot auth after mount so Vue is ready
useAuth().init()
