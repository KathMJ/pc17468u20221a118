import { createApp } from 'vue'
import AppComponent from './app.component.vue'

import 'primeflex/primeflex.css'
import 'primeicons/primeicons.css'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

import PrimeVuePlugin from './shared/infrastructure/plugins/primevue'
import i18n from './shared/infrastructure/i18n' // index.js export default

const app = createApp(AppComponent)

app.use(PrimeVue, { theme: { preset: Aura } })

app.use(PrimeVuePlugin)

// i18n
app.use(i18n)

app.mount('#app')
