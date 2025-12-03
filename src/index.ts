import { createApp } from 'vue';
import { createPinia } from 'pinia'
import { useThemeStore } from '@/stores/theme'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue';
import './styles/globals.css';
import './styles/reset.css';
import router from './router'

const app = createApp(App)
const pinia = createPinia()


pinia.use(piniaPluginPersistedstate)

app.use(router)
app.use(pinia)

const theme = useThemeStore()
theme.init()

app.mount('#root')
