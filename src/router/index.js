import { createRouter, createWebHistory } from 'vue-router'
// Modificamos la importación para apuntar a tu archivo principal
import IndexView from '../views/index.vue' 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: IndexView // Usamos el componente que acabamos de importar
    },
    {
      path: '/about',
      name: 'about',
      // Esto carga la página About de forma perezosa (lazy-loading)
      component: () => import('../views/About.vue')
    }
  ]
})

export default router