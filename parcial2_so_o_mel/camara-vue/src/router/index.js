import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { registrarPagina } from '../services/storage'
import { registrarSecao } from '../composables/useCookies'

// Rotas exibidas no menu principal.
export const rotas = [
  { path: '/', name: 'inicio', label: 'Início', component: HomeView },
  {
    path: '/editais',
    name: 'editais',
    label: 'Editais',
    component: () => import('../views/EditaisView.vue'),
  },
  {
    path: '/regimento-interno',
    name: 'regimento-interno',
    label: 'Regimento Interno',
    component: () => import('../views/RegimentoInternoView.vue'),
  },
  {
    path: '/publicacoes',
    name: 'publicacoes',
    label: 'Publicações',
    component: () => import('../views/PublicacoesView.vue'),
  },
  {
    path: '/comissoes',
    name: 'comissoes',
    label: 'Comissões',
    component: () => import('../views/ComissoesView.vue'),
  },
  {
    path: '/eventos',
    name: 'eventos',
    label: 'Eventos',
    component: () => import('../views/EventosView.vue'),
  },
  {
    path: '/ouvidoria',
    name: 'ouvidoria',
    label: 'Ouvidoria',
    component: () => import('../views/OuvidoriaView.vue'),
  },
]

// Rotas adicionais não exibidas no menu principal.
const routes = [
  ...rotas,
  {
    path: '/vereadores/:id',
    name: 'vereador',
    component: () => import('../views/VereadorView.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'nao-encontrada',
    component: () => import('../views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  registrarPagina(to.fullPath)
  registrarSecao(to.path)
})

export default router
