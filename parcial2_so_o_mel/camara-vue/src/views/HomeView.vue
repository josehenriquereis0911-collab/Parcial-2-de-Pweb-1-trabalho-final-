<script setup>
import { RouterLink } from 'vue-router'
import { getNoticias, getVereadores } from '../services/api'
import { useFetch } from '../composables/useFetch'
import NewsSlider from '../components/NewsSlider.vue'
import { computed, onMounted } from 'vue'
import { useCookies } from '../composables/useCookies'
import { registrarAcessoHome, gravarLocal, lerSessao, gravarSessao } from '../services/storage'

const { dados: noticias, carregando: carregandoNoticias, erro: erroNoticias, recarregar: recarregarNoticias } = useFetch(getNoticias)
const { dados: vereadores, carregando: carregandoVereadores, erro: erroVereadores, recarregar: recarregarVereadores } = useFetch(getVereadores)

const { aceito, ultimaVisita, totalVisitas, ultimaSecao } = useCookies()

onMounted(registrarAcessoHome)

// "Continuar de onde parou": usa o cookie ultimaSecao (somente rotas internas válidas).
const secaoRetomar = computed(() => {
  const caminho = ultimaSecao.value
  if (!caminho.startsWith('/') || caminho.startsWith('//')) return null
  const conhecido = acessos.find((acesso) => acesso.to === caminho)
  if (conhecido) return { to: caminho, rotulo: conhecido.titulo }
  if (caminho.startsWith('/vereadores/')) return { to: caminho, rotulo: 'Perfil de vereador' }
  return null
})

function registrarUltimoVereador(nome) {
  gravarLocal('ultimoVereadorVisualizado', nome)
  const vistos = lerSessao('vereadoresVistosSessao', [])
  if (!vistos.includes(nome)) gravarSessao('vereadoresVistosSessao', [...vistos, nome])
}

const acessos = [
  { to: '/editais', titulo: 'Editais', texto: 'Consulte os editais da Câmara.' },
  { to: '/regimento-interno', titulo: 'Regimento Interno', texto: 'Consulte o regimento da Câmara.' },
  { to: '/publicacoes', titulo: 'Publicações', texto: 'Acesse as publicações oficiais.' },
  { to: '/eventos', titulo: 'Eventos', texto: 'Veja o cronograma de Eventos.' },
  { to: '/comissoes', titulo: 'Comissões', texto: 'Conheça as comissões legislativas.' },
  { to: '/ouvidoria', titulo: 'Ouvidoria', texto: 'Entre em contato com a Ouvidoria.' },
]
</script>

<template>
<section v-if="aceito" class="container-fluid">
  <p class="aviso visita" role="status">
    <template v-if="ultimaVisita">Bem-vindo(a) de volta! Última visita: {{ ultimaVisita }}.</template>
    <template v-else>Esta é a sua primeira visita registrada. Seja bem-vindo(a)!</template>
    Visitas registradas: {{ totalVisitas }}.
    <RouterLink v-if="secaoRetomar" :to="secaoRetomar.to">Continuar em {{ secaoRetomar.rotulo }}</RouterLink>
  </p>
</section>

<section class="noticias container-fluid">
  <h2>Principais Notícias</h2>
  <p v-if="carregandoNoticias" role="status">Carregando notícias...</p>
  <div v-else-if="erroNoticias" role="alert">
    <p>{{ erroNoticias }}</p><button type="button" @click="recarregarNoticias">Tentar novamente</button>
  </div>
  <NewsSlider v-else :noticias="noticias" />
</section>

<section class="acesso-rapido container-fluid">
  <h2>Acesso Rápido</h2>
  <div class="acesso-cards">
    <RouterLink v-for="acesso in acessos" :key="acesso.to" :to="acesso.to" class="acesso-card card shadow-sm">
      <h3>{{ acesso.titulo }}</h3><p>{{ acesso.texto }}</p>
    </RouterLink>
  </div>
</section>

<section class="vereadores container-fluid">
  <h2>Conheça os Vereadores</h2>
  <p v-if="carregandoVereadores" role="status">Carregando vereadores...</p>
  <div v-else-if="erroVereadores" role="alert">
    <p>{{ erroVereadores }}</p><button type="button" @click="recarregarVereadores">Tentar novamente</button>
  </div>
  <p v-else-if="vereadores.length === 0">Nenhum vereador cadastrado.</p>
  <div v-else class="vereadores-container">
    <article v-for="vereador in vereadores" :key="vereador.id" class="vereador-card card shadow-sm">
      <div class="foto-vereador">Foto</div><h3>{{ vereador.nome }}</h3>
      <p>Partido: {{ vereador.partido }}</p><p>{{ vereador.cargo }}</p>
      <RouterLink :to="{ name: 'vereador', params: { id: vereador.id } }" @click="registrarUltimoVereador(vereador.nome)">Ver perfil</RouterLink>
    </article>
  </div>
</section>
</template>
