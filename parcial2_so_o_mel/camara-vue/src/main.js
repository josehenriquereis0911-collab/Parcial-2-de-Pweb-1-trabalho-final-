// Bootstrap é carregado antes do CSS local pelo index.html.
import './assets/camara.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
