import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// --- Configuración de Vuetify ---
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Importar los íconos (Material Design Icons)
import '@mdi/font/css/materialdesignicons.css' 

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi', // Le decimos a Vuetify que use los íconos MDI
  },
})

// --- Creación de la app ---
const app = createApp(App)

app.use(router)
app.use(vuetify)

app.mount('#app')