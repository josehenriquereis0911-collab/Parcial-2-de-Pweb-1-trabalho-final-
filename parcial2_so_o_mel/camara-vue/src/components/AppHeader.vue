<script setup>
import { onMounted, ref } from 'vue'
import { rotas } from '../router'
import { lerLocal, gravarLocal } from '../services/storage'

// Tema (localStorage, chave "temaPreferido") mantido do projeto legado.
const escuro = ref(false)

function aplicarTema() {
  if (escuro.value) {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
}

function alternarTema() {
  escuro.value = !escuro.value
  aplicarTema()
  try {
    gravarLocal('temaPreferido', escuro.value ? 'escuro' : 'claro')
  } catch {
    /* localStorage indisponível */
  }
}

onMounted(() => {
  try {
    escuro.value = lerLocal('temaPreferido', 'claro') === 'escuro'
  } catch {
    escuro.value = false
  }
  aplicarTema()
})
</script>

<template>
  <header class="cabecalho-site d-flex flex-wrap align-items-center justify-content-between gap-3">
    <div class="logo">
      <h1>Câmara Municipal</h1>
      <p>Cidade fictícia</p>
    </div>
    <nav class="navegacao-site d-flex flex-wrap gap-3" aria-label="Navegação principal">
      <RouterLink v-for="rota in rotas" :key="rota.name" :to="rota.path">
        {{ rota.label }}
      </RouterLink>
    </nav>
    <button id="theme-toggle-btn" type="button" class="btn-tema btn btn-outline-light" @click="alternarTema">
      {{ escuro ? '☀️ Modo Claro' : '🌙 Modo Escuro' }}
    </button>
  </header>
</template>

<style scoped>
.btn-tema {
  background: none;
  border: 2px solid white;
  color: white;
  padding: 8px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
}

nav a.router-link-exact-active {
  color: #718baa;
  font-weight: bold;
}
</style>
