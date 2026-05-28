import { createRouter, createWebHistory } from 'vue-router'
import ProgramasList from '../views/ProgramasList.vue'
import ProgramaForm from '../views/ProgramaForm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'programas',
      component: ProgramasList,
    },
    {
      path: '/nuevo',
      name: 'nuevo-programa',
      component: ProgramaForm,
    },
    {
      path: '/editar/:id',
      name: 'editar-programa',
      component: ProgramaForm,
    },
  ],
})

export default router
