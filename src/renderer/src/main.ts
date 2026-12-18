import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// 挂载前先按窗口宽度设一个初始缩放，避免首帧以 1920 原始宽度闪一下
document.documentElement.style.setProperty(
  '--app-zoom',
  String(document.documentElement.clientWidth / 1920)
)

app.mount('#app')
