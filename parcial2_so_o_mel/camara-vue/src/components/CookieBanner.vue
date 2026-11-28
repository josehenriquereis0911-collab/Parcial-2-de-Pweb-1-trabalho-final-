<script setup>
import { onMounted } from 'vue'
import { useCookies } from '../composables/useCookies'

const { mostrarBanner, aceitarCookies, recusarCookies, aceito, registrarVisita } = useCookies()

onMounted(() => {
  if (aceito.value) registrarVisita()
})
</script>

<template>
  <aside
    v-if="mostrarBanner"
    class="cookie-banner shadow-lg"
    role="dialog"
    aria-label="Aviso sobre cookies"
  >
    <p>
      Utilizamos cookies para registrar a data da sua última visita, o total de visitas e a última
      seção acessada. Você pode aceitar ou recusar; o site funciona nos dois casos.
    </p>
    <div class="cookie-acoes">
      <button class="btn-recusar" type="button" @click="recusarCookies">Recusar</button>
      <button class="btn btn-primary" type="button" @click="aceitarCookies">Aceitar</button>
    </div>
  </aside>
</template>

<style scoped>
.cookie-banner {
  position: fixed;
  z-index: 1200;
  right: 20px;
  bottom: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 22px;
  color: #fff;
  background: #0d1321;
  border-radius: 8px;
  box-shadow: 0 4px 18px #0004;
}
.cookie-banner p {
  margin: 0;
}
.cookie-acoes {
  display: flex;
  flex: 0 0 auto;
  gap: 10px;
}
.cookie-acoes button {
  padding: 10px 22px;
  color: #fff;
  background: #2b4d68;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
}
.cookie-acoes .btn-recusar {
  background: transparent;
  border: 1px solid #fff;
}
@media (max-width: 650px) {
  .cookie-banner {
    flex-direction: column;
    align-items: stretch;
  }
  .cookie-acoes {
    justify-content: flex-end;
  }
}
</style>
