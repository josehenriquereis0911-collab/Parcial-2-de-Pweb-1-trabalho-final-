<script setup>
import { getEditais } from '../services/api'
import { useFetch } from '../composables/useFetch'

const { dados: editais, carregando, erro, recarregar } = useFetch(getEditais)
</script>

<template>
<section class="pagina-interna">
  <h2>Editais</h2>
  <p class="descricao-pagina">Confira os editais publicados pela Câmara Municipal.</p>

  <p v-if="carregando" role="status" class="alert alert-info">Carregando editais...</p>
  <div v-else-if="erro" role="alert" class="alert alert-danger">
    <p>{{ erro }}</p>
    <button type="button" @click="recarregar">Tentar novamente</button>
  </div>
  <div v-else-if="editais.length === 0">
    <p>Nenhum edital encontrado.</p>
  </div>
  <div v-else class="tabela-container">
    <table class="tabela-eventos">
      <thead><tr><th>Edital</th><th>Data</th><th>Situação</th><th>Arquivo</th></tr></thead>
      <tbody>
        <tr v-for="edital in editais" :key="edital.nome">
          <td>{{ edital.nome }}</td><td>{{ edital.data }}</td><td>{{ edital.situacao }}</td>
          <td><a v-if="edital.arquivo" :href="edital.arquivo" target="_blank" rel="noreferrer">Abrir arquivo</a><span v-else>Arquivo não informado</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
</template>
