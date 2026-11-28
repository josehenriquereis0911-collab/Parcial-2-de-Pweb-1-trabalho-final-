import { computed, ref } from 'vue'
import { lerSessao, gravarSessao } from '../services/storage'

/*
 * Cookies do projeto (nenhum duplica dados do localStorage/sessionStorage):
 *  - cookieAceite : decisão do visitante sobre cookies ("Sim" | "Nao")      – 180 dias
 *  - ultimaVisita : data da visita anterior                                  –  30 dias
 *  - totalVisitas : visitas (sessões do navegador) já registradas            –  30 dias
 *  - ultimaSecao  : última rota visitada, usada em "Continuar de onde parou" –   7 dias
 * Os três últimos só são gravados após o aceite.
 */
const COOKIES_OPCIONAIS = ['ultimaVisita', 'totalVisitas', 'ultimaSecao']
// Cookies de versões anteriores, removidos para não duplicar o localStorage.
const COOKIES_ANTIGOS = ['nomeVisitante', 'totalAcessos', 'temaPreferido']

function lerCookie(nome) {
  const prefixo = `${nome}=`
  const item = document.cookie.split('; ').find((cookie) => cookie.startsWith(prefixo))
  return item ? decodeURIComponent(item.slice(prefixo.length)) : null
}

function gravarCookie(nome, valor, dias = 30) {
  document.cookie = `${nome}=${encodeURIComponent(valor)}; max-age=${dias * 24 * 60 * 60}; path=/; SameSite=Lax`
}

function apagarCookie(nome) {
  document.cookie = `${nome}=; max-age=0; path=/; SameSite=Lax`
}

COOKIES_ANTIGOS.forEach(apagarCookie)

const decisao = ref(lerCookie('cookieAceite')) // 'Sim' | 'Nao' | null
const aceito = computed(() => decisao.value === 'Sim')
const mostrarBanner = computed(() => decisao.value === null)

const ultimaVisita = ref('')
const totalVisitas = ref(0)
const ultimaSecao = ref(lerCookie('ultimaSecao') || '')

function registrarVisita() {
  if (!aceito.value) return

  totalVisitas.value = Number.parseInt(lerCookie('totalVisitas') || '0', 10) || 0

  // A visita é contada uma vez por sessão do navegador (recarregar a página não conta de novo).
  if (lerSessao('visitaContada') === true) {
    ultimaVisita.value = lerSessao('visitaAnterior', '')
    return
  }

  const anterior = lerCookie('ultimaVisita') || ''
  totalVisitas.value += 1
  gravarCookie('totalVisitas', String(totalVisitas.value))
  gravarCookie('ultimaVisita', new Date().toLocaleDateString('pt-BR'))
  gravarSessao('visitaAnterior', anterior)
  gravarSessao('visitaContada', true)
  ultimaVisita.value = anterior
}

// Chamada pelo roteador a cada navegação.
export function registrarSecao(caminho) {
  if (!aceito.value || !caminho || caminho === '/') return
  gravarCookie('ultimaSecao', caminho, 7)
  ultimaSecao.value = caminho
}

export function useCookies() {
  function aceitarCookies() {
    gravarCookie('cookieAceite', 'Sim', 180)
    decisao.value = 'Sim'
    registrarVisita()
  }

  function recusarCookies() {
    gravarCookie('cookieAceite', 'Nao', 180)
    decisao.value = 'Nao'
    COOKIES_OPCIONAIS.forEach(apagarCookie)
    ultimaVisita.value = ''
    totalVisitas.value = 0
    ultimaSecao.value = ''
  }

  return {
    mostrarBanner,
    aceito,
    ultimaVisita,
    totalVisitas,
    ultimaSecao,
    aceitarCookies,
    recusarCookies,
    registrarVisita,
  }
}
