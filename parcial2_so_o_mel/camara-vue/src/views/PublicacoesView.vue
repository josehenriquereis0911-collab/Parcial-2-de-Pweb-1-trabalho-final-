<script setup>
import { getPublicacoes } from '../services/api'
import { useFetch } from '../composables/useFetch'

const { dados: publicacoes, carregando, erro, recarregar } = useFetch(getPublicacoes)
</script>

<template>
<section class="pagina-interna">
  <h2>Publicações</h2>
  <p class="descricao-pagina">Acesse as publicações oficiais da Câmara Municipal.</p>

  <p v-if="carregando" role="status" class="alert alert-info">Carregando publicações...</p>
  <div v-else-if="erro" role="alert" class="alert alert-danger">
    <p>{{ erro }}</p><button type="button" @click="recarregar">Tentar novamente</button>
  </div>
  <p v-else-if="publicacoes.length === 0">Nenhuma publicação encontrada.</p>
  <div v-else class="tabela-container">
    <table class="tabela-eventos">
      <thead><tr><th>Publicação</th><th>Data</th><th>Descrição</th><th>Arquivo</th></tr></thead>
      <tbody>
        <tr v-for="publicacao in publicacoes" :key="publicacao.nome">
          <td>{{ publicacao.nome }}</td><td>{{ publicacao.data }}</td><td>{{ publicacao.descricao }}</td>
          <td><a v-if="publicacao.arquivo" :href="publicacao.arquivo" target="_blank" rel="noreferrer">Abrir arquivo</a><span v-else>Arquivo não informado</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
</template>
