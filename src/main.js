import { createApp } from 'vue'
import '@/assets/css/style.css'
import '@/assets/css/post_job.css'
import App from './App.vue'
import router from './routers/index.js'

const app = createApp(App)

app.use(router)

app.mount('#app')
