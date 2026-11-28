# Changelog

Todas as mudanças relevantes do projeto (Trabalho 03 – Câmara de Vereadores).

## [Parcial 1] - 2026-11-20

### Adicionado
- Criado projeto com Vite + Vue 3 (`camara-vue/`).
- Adicionado Vue Router com 7 rotas: Início, Editais, Regimento Interno, Publicações, Comissões, Eventos e Ouvidoria (navegação SPA, sem recarregar a página).
- Criado componente `AppHeader` (logo, navegação com `RouterLink` e botão de tema claro/escuro, que continua gravando `temaPreferido` no localStorage).
- Criadas as views das 7 rotas, com o conteúdo do projeto original passado para dados em `v-for`.
- Configurados ESLint e Prettier (`npm run lint` e `npm run format`).

### Alterado
- Projeto original (HTML/CSS/JS) movido para a pasta `legado/`, sem modificações.
- `camara.css` reaproveitado em `camara-vue/src/assets/`; imagens do carrossel copiadas para `camara-vue/public/source/`.

### Pendente (Parcial 2)
- Migrar o slider da home, favoritos, sessionStorage e cookies para componentes Vue.
- Comunicação assíncrona com Fetch API (GET em JSON na pasta `public/`).
- Corrigir bugs herdados do legado (ver `README.md`).

## [Preparação Parcial 2] - 2026-11-23

### Adicionado
- Criado cadastro local dos quatro vereadores com os dados que já existiam no HTML legado.
- Criada a view `VereadorView.vue` para exibir um perfil individual por identificador.
- Adicionada a rota dinâmica `/vereadores/:id`.
- Adicionados links "Ver perfil" nos cards de vereadores da página inicial.

### Alterado
- Separadas as rotas do menu das rotas auxiliares, evitando exibir a página não encontrada no cabeçalho.
- Adicionados ajustes responsivos à página de perfil individual.

### Pendente
- Migrar os dados dos vereadores para JSON e carregá-los com Fetch API.
- Implementar o componente `NewsSlider.vue`.

## [Parcial 2 - Etapa Fetch API] - 2026-11-23

### Adicionado
- Criados os arquivos JSON de vereadores, notícias, editais, eventos, publicações e comissões em `public/data/`.
- Criado `src/services/api.js` com funções GET para carregar os dados.
- Criado o composable `useFetch.js` para centralizar dados, carregamento, erro e nova tentativa.
- Migradas as páginas de Editais, Eventos, Publicações e Comissões para consumo de JSON via Fetch API.
- Migrada a Home para carregar notícias e vereadores via Fetch API.
- Migrado o perfil individual do vereador para buscar o registro pelo identificador na rota.

### Alterado
- Os dados dos vereadores passaram a ter uma única fonte: `public/data/vereadores.json`.
- Adicionados estados de carregamento, erro e conteúdo vazio nas páginas que consomem dados.

### Pendente
- Implementar o componente `NewsSlider.vue` e demais itens de armazenamento.
- Instalar e aplicar Bootstrap 5.
- Executar lint e build em ambiente com versão de Node.js compatível.


## [Parcial 2 - Etapa Armazenamento e Slider] - 2026-11-23

### Adicionado
- Criado serviço `src/services/storage.js` para centralizar o uso seguro de localStorage e sessionStorage.
- Migrado o controle de tema e o registro de acessos da página inicial para localStorage.
- Implementado o componente `NewsSlider.vue`, com navegação automática (10 segundos quando há mais de uma notícia), controles manuais, persistência do slide na sessão e favoritos no localStorage.
- Implementado o componente `CookieBanner.vue` com aceite e registro de última visita, total de acessos e nome do visitante em cookies.
- Migrado para sessionStorage o início da sessão, histórico de páginas, rascunho da Ouvidoria, último protocolo consultado e vereadores vistos na sessão.
- Migrada a Ouvidoria para campos reativos Vue, mantendo o aviso de que o envio é apenas demonstrativo.

### Observação
- O slider utiliza os registros disponíveis em `public/data/noticias.json`. Com apenas uma notícia, os controles e a rotação automática ficam desativados até que novos registros sejam adicionados ao JSON.
- Os cookies de métricas e preferências só são gravados após o aceite do banner.

## [Parcial 2 - Etapa Bootstrap e validação] - 2026-11-23

### Alterado
- Bootstrap 5.3.3 integrado por CDN no `index.html`, carregado antes de `camara.css`.
- Aplicadas classes Bootstrap na navegação, nos cards da Home, nos campos da Ouvidoria e nos avisos de carregamento/erro.
- Acrescentadas regras responsivas mantendo a identidade visual original.
- Adicionados scripts não destrutivos `npm run lint:check` e `npm run format:check`.

### Limitações do ambiente
- A instalação do Bootstrap via npm não foi possível por falha de DNS/acesso ao registry. A versão via CDN requer internet para carregar os estilos; o CSS local continua disponível.
- A versão de Node disponível é 22.16.0, inferior ao requisito 22.18.0 do projeto; build e lint dependem de instalação das dependências.

## Etapa 5 — Correções e preparação de entrega (23/11/2026)
- Persistência de números de protocolos demonstrativos e sequência durante a sessão, evitando repetição após recarregamento.
- Três notícias no JSON para permitir testes de slider e favoritos; as duas novas são explicitamente demonstrativas.
- Temporizador do slider iniciado somente após montagem do componente.
- Criados esqueleto de relatório SBC e checklist de testes.
- Build, lint e testes visuais ainda pendentes de execução.

## [Preparação para envio da Parcial 2] - 2026-11-23

### Documentação
- Adicionado `RELATORIO_SBC_RASCUNHO_PARCIAL2.md` com arquitetura, tecnologias, armazenamento e resultados de testes informados pelo grupo.
- Adicionado `CHECKLIST_ENTREGA_PARCIAL2.md` com requisitos de e-mail e verificações pendentes.
- Registrados resultados locais: build, lint e format:check aprovados; Fetch API e armazenamento inspecionados no navegador.

### Pendências
- Testes funcionais completos, revisão dos dados demonstrativos e publicação do repositório remoto.

## [Parcial 2 - Fechamento] - 2026-11-27

### Adicionado
- Banner de cookies com opção **Recusar**; recusa apaga os cookies opcionais.
- Cookie `ultimaSecao` e bloco "Continuar de onde parou" / resumo de visita na Home.
- `urlPublica()` em `api.js` (imagens respeitam o `BASE_URL`) e mensagens de erro em português para falha de rede, 404 e JSON inválido.

### Corrigido
- `VereadorView`: perfil inexistente lançava `TypeError`; agora exibe "Vereador não encontrado". Adicionada proteção contra respostas fora de ordem.
- Cookies `ultimaVisita`/`totalAcessos` eram gravados mas nunca exibidos; `totalAcessos` contava recarregamentos.

### Alterado
- Cookies reorganizados: `totalAcessos` → `totalVisitas` (por sessão); `nomeVisitante` removido (nome só no localStorage, sem duplicação). Cookies antigos são apagados automaticamente.
- README atualizado (Bootstrap, bugs herdados, cookies).
