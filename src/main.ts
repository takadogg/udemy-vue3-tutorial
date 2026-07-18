import { createApp } from 'vue'
import App from './App.vue'
import Hello from './components/Hello.vue'


const app = createApp(App)
//　グローバルに登録する場合。マウント前に登録するのがポイント。
app.component('Hello', Hello)
app.mount('#app')
