const BASE_URL = import.meta.env.BASE_URL
const BASE_DATA_URL = `${BASE_URL}data/`

// Converte caminhos de /public (ex.: "/source/foto.webp") respeitando o BASE_URL do Vite.
export function urlPublica(caminho) {
  if (!caminho || /^(https?:)?\/\//.test(caminho)) return caminho
  return `${BASE_URL}${caminho.replace(/^\//, '')}`
}

// GET em um arquivo JSON de public/data, com mensagens de erro em português.
async function getJson(arquivo) {
  let resposta

  try {
    resposta = await fetch(`${BASE_DATA_URL}${arquivo}`, {
      headers: { Accept: 'application/json' },
    })
  } catch {
    throw new Error('Falha de conexão: não foi possível acessar os dados. Tente novamente.')
  }

  if (resposta.status === 404) {
    throw new Error('Os dados solicitados não foram encontrados (HTTP 404).')
  }

  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar os dados (HTTP ${resposta.status}).`)
  }

  try {
    return await resposta.json()
  } catch {
    throw new Error('Os dados recebidos estão em formato inválido.')
  }
}

export function getVereadores() {
  return getJson('vereadores.json')
}

export function getVereadorPorId(id) {
  return getVereadores().then((lista) => lista.find((vereador) => vereador.id === id) ?? null)
}

export function getNoticias() {
  return getJson('noticias.json')
}

export function getEditais() {
  return getJson('editais.json')
}

export function getEventos() {
  return getJson('eventos.json')
}

export function getPublicacoes() {
  return getJson('publicacoes.json')
}

export function getComissoes() {
  return getJson('comissoes.json')
}
