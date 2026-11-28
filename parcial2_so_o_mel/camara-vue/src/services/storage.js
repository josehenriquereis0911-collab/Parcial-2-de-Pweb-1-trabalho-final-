const STORAGE_KEYS = {
  tema: 'temaPreferido',
  favoritos: 'noticiasFavoritas',
  acessosHome: 'totalAcessosHome',
  ultimoVereador: 'ultimoVereadorVisualizado',
  nomeVisitante: 'nomeUltimoVisitante',
  sessaoInicio: 'sessaoInicio',
  paginas: 'paginasVisitadas',
  rascunho: 'rascunhoOuvidoria',
  ultimoProtocolo: 'ultimoProtocoloConsultado',
  slide: 'slideAtual',
  vereadoresVistos: 'vereadoresVistosSessao',
  visitaContada: 'visitaContada',
  visitaAnterior: 'visitaAnterior',
}

function lerJSON(storage, chave, padrao) {
  try {
    const valor = storage.getItem(chave)
    return valor === null ? padrao : JSON.parse(valor)
  } catch {
    return padrao
  }
}

function gravarJSON(storage, chave, valor) {
  try {
    storage.setItem(chave, JSON.stringify(valor))
  } catch {
    // O navegador pode bloquear o armazenamento; a aplicação continua funcionando.
  }
}

export function lerLocal(chave, padrao = null) {
  try { return localStorage.getItem(chave) ?? padrao } catch { return padrao }
}
export function gravarLocal(chave, valor) {
  try { localStorage.setItem(chave, valor) } catch { /* armazenamento indisponível */ }
}
export function lerLocalJSON(chave, padrao = []) {
  try { return lerJSON(localStorage, chave, padrao) } catch { return padrao }
}
export function gravarLocalJSON(chave, valor) {
  try { gravarJSON(localStorage, chave, valor) } catch { /* armazenamento indisponível */ }
}
export function lerSessao(chave, padrao = null) {
  try { return lerJSON(sessionStorage, chave, padrao) } catch { return padrao }
}
export function gravarSessao(chave, valor) {
  try { gravarJSON(sessionStorage, chave, valor) } catch { /* armazenamento indisponível */ }
}
export function removerSessao(chave) { try { sessionStorage.removeItem(chave) } catch { /* indisponível */ } }

export function registrarPagina(caminho) {
  if (lerSessao(STORAGE_KEYS.sessaoInicio) === null) {
    gravarSessao(STORAGE_KEYS.sessaoInicio, new Date().toISOString())
  }
  const paginas = lerSessao(STORAGE_KEYS.paginas, [])
  paginas.push({ pagina: caminho || '/', hora: new Date().toLocaleTimeString('pt-BR') })
  gravarSessao(STORAGE_KEYS.paginas, paginas.slice(-50))
}

export function registrarAcessoHome() {
  const total = Number.parseInt(lerLocal(STORAGE_KEYS.acessosHome, '0'), 10) || 0
  gravarLocal(STORAGE_KEYS.acessosHome, String(total + 1))
}

export { STORAGE_KEYS }
