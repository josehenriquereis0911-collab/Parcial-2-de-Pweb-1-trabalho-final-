<script setup>
import { getEventos } from '../services/api'
import { useFetch } from '../composables/useFetch'

const { dados: eventos, carregando, erro, recarregar } = useFetch(getEventos)
</script>

<template>
<section class="ouvidoria">
  <h2>Cronograma de Eventos</h2>
  <p class="descricao-ouvidoria">Acompanhe o cronograma de atividades e eventos promovidos pela Câmara Municipal.</p>

  <p v-if="carregando" role="status" class="alert alert-info">Carregando eventos...</p>
  <div v-else-if="erro" role="alert" class="alert alert-danger">
    <p>{{ erro }}</p><button type="button" @click="recarregar">Tentar novamente</button>
  </div>
  <p v-else-if="eventos.length === 0">Nenhum evento encontrado.</p>
  <div v-else class="tabela-container">
    <table class="tabela-eventos">
      <thead><tr><th>Nome do Evento</th><th>Data</th><th>Horário</th><th>Local</th></tr></thead>
      <tbody>
        <tr v-for="evento in eventos" :key="`${evento.nome}-${evento.data}`">
          <td>{{ evento.nome }}</td><td>{{ evento.data }}</td><td>{{ evento.hora }}</td><td>{{ evento.local }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
</template>
