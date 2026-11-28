import { onMounted, ref } from 'vue'

export function useFetch(fetchFunction) {
  const dados = ref([])
  const carregando = ref(true)
  const erro = ref('')

  async function carregar() {
    carregando.value = true
    erro.value = ''

    try {
      dados.value = await fetchFunction()
    } catch (error) {
      erro.value = error instanceof Error ? error.message : 'Ocorreu um erro inesperado.'
    } finally {
      carregando.value = false
    }
  }

  onMounted(carregar)

  return {
    dados,
    carregando,
    erro,
    recarregar: carregar,
  }
}
