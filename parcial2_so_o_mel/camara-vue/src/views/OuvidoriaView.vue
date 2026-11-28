<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import { lerLocal, gravarLocal, lerSessao, gravarSessao, removerSessao } from '../services/storage'

const protocolos = ref(lerSessao('protocolosOuvidoriaDemo', []))
const mensagemEnvio = ref('')
const resultadoConsulta = ref('')
const formulario = reactive({ tipo: '', nome: '', email: '', telefone: '', assunto: '', mensagem: '' })
const protocoloConsultado = ref(lerSessao('ultimoProtocoloConsultado', ''))
const sequencia = ref(lerSessao('sequenciaOuvidoriaDemo', 0))

onMounted(() => {
  const rascunho = lerSessao('rascunhoOuvidoria', {})
  formulario.tipo = rascunho.tipo || ''
  formulario.assunto = rascunho.assunto || ''
  formulario.mensagem = rascunho.mensagem || ''
  formulario.nome = lerLocal('nomeUltimoVisitante', '')
})
watch(() => [formulario.tipo, formulario.assunto, formulario.mensagem], ([tipo, assunto, mensagem]) => {
  if (!tipo && !assunto && !mensagem) removerSessao('rascunhoOuvidoria')
  else gravarSessao('rascunhoOuvidoria', { tipo, assunto, mensagem })
})
watch(() => formulario.nome, (nome) => {
  const valor = nome.trim()
  if (valor) gravarLocal('nomeUltimoVisitante', valor)
})

function enviar(evento) {
  const formularioEl = evento.currentTarget
  if (!formularioEl.reportValidity()) return
  sequencia.value += 1
  gravarSessao('sequenciaOuvidoriaDemo', sequencia.value)
  const ano = new Date().getFullYear()
  const protocolo = `OUV-${ano}-${String(sequencia.value).padStart(6, '0')}`
  protocolos.value.push(protocolo)
  gravarSessao('protocolosOuvidoriaDemo', protocolos.value)
  mensagemEnvio.value = `Protocolo de demonstração: ${protocolo}. Este protótipo não envia a manifestação à Câmara.`
  resultadoConsulta.value = ''
  removerSessao('rascunhoOuvidoria')
  formulario.tipo = ''; formulario.email = ''; formulario.telefone = ''; formulario.assunto = ''; formulario.mensagem = ''
  formulario.nome = lerLocal('nomeUltimoVisitante', '')
}
function consultar(evento) {
  const formularioEl = evento.currentTarget
  if (!formularioEl.reportValidity()) return
  const dados = new FormData(formularioEl)
  const protocolo = String(dados.get('protocolo') ?? '').trim().toUpperCase()
  protocoloConsultado.value = protocolo
  gravarSessao('ultimoProtocoloConsultado', protocolo)
  resultadoConsulta.value = protocolos.value.includes(protocolo)
    ? `O protocolo ${protocolo} foi criado nesta sessão de demonstração. Nenhuma manifestação foi enviada à Câmara.`
    : 'Protocolo não encontrado nesta sessão. Neste protótipo, os protocolos só existem durante a sessão atual do navegador.'
}
</script>
<template>
  <section class="ouvidoria container-fluid">
    <h2>Ouvidoria</h2>
    <p class="descricao-ouvidoria">
      A Ouvidoria é um canal de comunicação entre os cidadãos e a Câmara Municipal. Por meio deste
      espaço, você pode enviar sugestões, reclamações, elogios, denúncias e solicitações.
    </p>
    <p class="aviso-prototipo" role="note">
      Protótipo acadêmico: nenhuma manifestação é enviada à Câmara. Somente os números de protocolo são guardados temporariamente nesta sessão para testar
      a consulta nesta sessão.
    </p>
    <div class="ouvidoria-conteudo">
      <div class="manifestacao">
        <h3>Envie sua Manifestação</h3>
        <form class="formulario-bootstrap" id="form-ouvidoria" @submit.prevent="enviar">
          <label for="tipo">Tipo de manifestação</label>
          <select class="form-select" id="tipo" name="tipo" v-model="formulario.tipo" required>
            <option value="">Selecione</option>
            <option value="reclamacao">Reclamação</option>
            <option value="sugestao">Sugestão</option>
            <option value="elogio">Elogio</option>
            <option value="denuncia">Denúncia</option>
            <option value="solicitacao">Solicitação</option>
          </select>
          <label for="nome">Nome</label>
          <input class="form-control" id="nome" v-model="formulario.nome" type="text" name="nome" placeholder="Digite seu nome" required />
          <label for="email">E-mail</label>
          <input class="form-control" id="email" v-model="formulario.email" type="email" name="email" placeholder="Digite seu e-mail" required />
          <label for="telefone">Telefone</label>
          <input class="form-control" id="telefone" v-model="formulario.telefone" type="tel" name="telefone" placeholder="(00) 00000-0000" />
          <label for="assunto">Assunto</label>
          <input class="form-control" id="assunto" v-model="formulario.assunto" type="text" name="assunto" placeholder="Informe o assunto" required />
          <label for="mensagem">Mensagem</label>
          <textarea class="form-control"
            id="mensagem"
            v-model="formulario.mensagem"
            name="mensagem"
            rows="6"
            placeholder="Digite sua manifestação"
            required
          ></textarea>
          <button class="btn btn-primary" type="submit">Gerar protocolo de demonstração</button>
          <p v-if="mensagemEnvio" class="mensagem-formulario" role="status" aria-live="polite">
            {{ mensagemEnvio }}
          </p>
        </form>
      </div>
      <div class="canais-atendimento">
        <h3>Canais de Atendimento</h3>
        <div class="atendimento-card">
          <h4>Telefone</h4>
          <p>(00) 0000-0000</p>
        </div>
        <div class="atendimento-card">
          <h4>E-mail</h4>
          <p>ouvidoria@camara.com</p>
        </div>
        <div class="atendimento-card">
          <h4>Horário de Atendimento</h4>
          <p>Segunda a sexta-feira</p>
          <p>Das 8h às 14h</p>
        </div>
        <div class="atendimento-card">
          <h4>Atendimento Presencial</h4>
          <p>Câmara Municipal</p>
          <p>Cidade Fictícia</p>
        </div>
      </div>
    </div>
    <div class="consulta-protocolo">
      <h3>Consulte sua Manifestação</h3>
      <p>Informe o protocolo gerado nesta sessão para testar a consulta.</p>
      <form @submit.prevent="consultar">
        <label for="protocolo">Número do protocolo</label>
        <input
          id="protocolo"
          v-model="protocoloConsultado"
          type="text"
          name="protocolo"
          placeholder="Ex.: OUV-2026-000001"
          required
        />
        <button class="btn btn-primary" type="submit">Consultar</button>
        <p v-if="resultadoConsulta" class="mensagem-formulario" role="status" aria-live="polite">
          {{ resultadoConsulta }}
        </p>
      </form>
    </div>
  </section>
</template>
