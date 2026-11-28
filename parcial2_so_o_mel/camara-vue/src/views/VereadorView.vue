<script setup>
import { onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { getVereadorPorId } from '../services/api'
import { gravarLocal, lerSessao, gravarSessao } from '../services/storage'

const props = defineProps({
  id: { type: String, required: true },
})

const vereador = ref(null)
const carregando = ref(true)
const erro = ref('')

let requisicao = 0

async function carregarVereador() {
  const atual = ++requisicao
  carregando.value = true
  erro.value = ''
  vereador.value = null

  try {
    const encontrado = await getVereadorPorId(props.id)
    if (atual !== requisicao) return

    vereador.value = encontrado

    if (encontrado) {
      gravarLocal('ultimoVereadorVisualizado', encontrado.nome)
      const vistos = lerSessao('vereadoresVistosSessao', [])
      if (!vistos.includes(encontrado.nome)) {
        gravarSessao('vereadoresVistosSessao', [...vistos, encontrado.nome])
      }
    }
  } catch (error) {
    if (atual !== requisicao) return
    erro.value = error instanceof Error ? error.message : 'Não foi possível carregar o perfil.'
  } finally {
    if (atual === requisicao) carregando.value = false
  }
}

watch(() => props.id, carregarVereador)
onMounted(carregarVereador)
</script>

<template>
<section class="perfil-vereador">
  <p v-if="carregando" role="status" class="alert alert-info">Carregando perfil...</p>
  <div v-else-if="erro" role="alert" class="alert alert-danger">
    <h2>Não foi possível carregar o perfil</h2><p>{{ erro }}</p>
    <button type="button" @click="carregarVereador">Tentar novamente</button>
  </div>
  <div v-else-if="!vereador" class="pagina-interna">
    <h2>Vereador não encontrado</h2>
    <p class="descricao-pagina">Não existe um perfil cadastrado para este endereço.</p>
    <RouterLink to="/">Voltar para a página inicial</RouterLink>
  </div>
  <template v-else>
    <h2>Perfil {{ vereador.cargo === 'Vereadora' ? 'da Vereadora' : 'do Vereador' }}</h2>
    <div class="perfil-conteudo">
      <div class="perfil-foto">Foto</div>
      <div class="perfil-informacoes">
        <h3>{{ vereador.nome }}</h3>
        <p><strong>Partido:</strong> {{ vereador.partido }}</p>
        <p><strong>Data de nascimento:</strong> {{ vereador.dataNascimento }}</p>
        <p><strong>Naturalidade:</strong> {{ vereador.naturalidade }}</p>
        <p><strong>Escolaridade:</strong> {{ vereador.escolaridade }}</p>
        <p><strong>Contato:</strong> {{ vereador.contato }}</p>
        <h4>Sobre {{ vereador.cargo === 'Vereadora' ? 'a vereadora' : 'o vereador' }}</h4>
        <p>{{ vereador.sobre }}</p>
      </div>
    </div>
    <div class="voltar-inicio"><RouterLink to="/">Voltar para a página inicial</RouterLink></div>
  </template>
</section>
</template>
