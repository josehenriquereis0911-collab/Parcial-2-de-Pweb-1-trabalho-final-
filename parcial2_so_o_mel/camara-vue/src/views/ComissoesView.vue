<script setup>
import { getComissoes } from '../services/api'
import { useFetch } from '../composables/useFetch'

const { dados: comissoes, carregando, erro, recarregar } = useFetch(getComissoes)
</script>

<template>
<section class="pagina-interna">
  <h2>Comissões</h2>
  <p class="descricao-pagina">Conheça as comissões que analisam os projetos da Câmara.</p>

  <p v-if="carregando" role="status" class="alert alert-info">Carregando comissões...</p>
  <div v-else-if="erro" role="alert" class="alert alert-danger">
    <p>{{ erro }}</p><button type="button" @click="recarregar">Tentar novamente</button>
  </div>
  <p v-else-if="comissoes.length === 0">Nenhuma comissão encontrada.</p>
  <div v-else class="comissoes-container">
    <article v-for="comissao in comissoes" :key="comissao.nome" class="comissao-card">
      <h3>{{ comissao.nome }}</h3><p>{{ comissao.descricao }}</p>
      <p><strong>Presidente:</strong> {{ comissao.presidente }}</p>
    </article>
  </div>
</section>
</template>
