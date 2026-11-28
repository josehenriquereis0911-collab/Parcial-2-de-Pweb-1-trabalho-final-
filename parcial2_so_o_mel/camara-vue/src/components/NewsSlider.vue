<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { lerLocalJSON, gravarLocalJSON, lerSessao, gravarSessao } from '../services/storage'
import { urlPublica } from '../services/api'

const props = defineProps({ noticias: { type: Array, default: () => [] } })
const indice = ref(0)
const favoritas = ref(lerLocalJSON('noticiasFavoritas', []))
let temporizador
let montado = false
const noticiaAtual = computed(() => props.noticias[indice.value])
const quantidade = computed(() => props.noticias.length)
const favorita = computed(() => noticiaAtual.value && favoritas.value.some((item) => String(item.id) === String(noticiaAtual.value.id)))

function irPara(proximo) {
  if (!quantidade.value) return
  indice.value = (proximo + quantidade.value) % quantidade.value
  gravarSessao('slideAtual', indice.value + 1)
}
function alternarFavorito() {
  if (!noticiaAtual.value) return
  const id = String(noticiaAtual.value.id)
  if (favorita.value) favoritas.value = favoritas.value.filter((item) => String(item.id) !== id)
  else favoritas.value = [...favoritas.value, { id, titulo: noticiaAtual.value.titulo, dataSalva: new Date().toLocaleDateString('pt-BR') }]
  gravarLocalJSON('noticiasFavoritas', favoritas.value)
}
function iniciarRotacao() {
  pararRotacao()
  if (montado && quantidade.value > 1) temporizador = window.setInterval(() => irPara(indice.value + 1), 10000)
}
function pararRotacao() { if (temporizador) window.clearInterval(temporizador) }
watch(() => props.noticias, (lista) => {
  if (lista.length) {
    const salvo = Number.parseInt(lerSessao('slideAtual', 1), 10) || 1
    indice.value = Math.min(Math.max(salvo - 1, 0), lista.length - 1)
    iniciarRotacao()
  }
}, { immediate: true })
onMounted(() => { montado = true; iniciarRotacao() })
onUnmounted(() => { montado = false; pararRotacao() })
</script>

<template>
  <div v-if="noticiaAtual" class="news-slider" @mouseenter="pararRotacao" @mouseleave="iniciarRotacao">
    <article class="noticia-principal">
      <img v-if="noticiaAtual.imagem" class="imagem-noticia" :src="urlPublica(noticiaAtual.imagem)" :alt="noticiaAtual.titulo" />
      <div class="news-slider-content">
        <p class="news-counter">Notícia {{ indice + 1 }} de {{ quantidade }}</p>
        <h3>{{ noticiaAtual.titulo }}</h3>
        <p>{{ noticiaAtual.resumo }}</p>
        <button type="button" class="btn-favorito" :aria-pressed="favorita" @click="alternarFavorito">{{ favorita ? '⭐ Favoritada' : '⭐ Favoritar notícia' }}</button>
      </div>
    </article>
    <div v-if="quantidade > 1" class="news-slider-controls" aria-label="Controles das notícias">
      <button type="button" aria-label="Notícia anterior" @click="irPara(indice - 1)">‹</button>
      <button v-for="(noticia, i) in noticias" :key="noticia.id" type="button" :aria-label="`Ir para notícia ${i + 1}`" :aria-current="i === indice ? 'true' : undefined" @click="irPara(i)">{{ i + 1 }}</button>
      <button type="button" aria-label="Próxima notícia" @click="irPara(indice + 1)">›</button>
    </div>
  </div>
  <p v-else>Nenhuma notícia disponível para exibição.</p>
</template>
