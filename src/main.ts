import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/main.css'

import { useTheme }    from '@/composables/useTheme'
import { useHashMode } from '@/composables/useHashMode'
import { useI18n }     from '@/i18n'

useI18n().init()
useTheme().init()

const app = createApp(App)
app.mount('#app')

useHashMode().init()