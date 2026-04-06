# MacuxiGO Development Plan

## Update 2026-04-05

- A estrategia ativa mudou para **Option C: Full rebuild around Supabase platform**.
- Este documento continua util como historico de risco, baseline e limpeza do fork.
- O plano executivo atual esta em [docs/macuxigo-supabase-rebuild-plan.md](./macuxigo-supabase-rebuild-plan.md).

## Context

MacuxiGO deve nascer como um produto proprio, inspirado no fluxo funcional do fork `adrianhajdin/uber`, mas sem dependencia de marca, copy, assets, nomes internos ou estrutura acoplada ao tutorial original.

O objetivo nao e manter um "Uber clone". O objetivo e transformar o repositorio atual em uma base de produto de mobilidade com identidade propria, fronteiras tecnicas claras e risco juridico reduzido.

## Understanding Summary

- O projeto atual e um app mobile em Expo Router com React Native, Clerk, Stripe, Google Maps, Zustand e PostgreSQL.
- O repositorio local ainda carrega branding e convencoes do upstream em nomes de pacote, `app.json`, `README`, `merchantIdentifier`, copy de onboarding e assets.
- A camada de API esta embutida em `app/(api)` e o app faz chamadas relativas como `/(api)/driver`, o que e fragil para distribuicao mobile real.
- A logica de precificacao e disponibilidade ainda e demonstrativa: motoristas sao posicionados com offset aleatorio e o calculo de tempo/preco roda no cliente.
- O fluxo Stripe confirma pagamento sem uma arquitetura dirigida por webhook como fonte de verdade.
- O repositorio original, conforme a pagina publica inspecionada em 2026-04-05, nao exibe arquivo de licenca visivel. Isso deve ser tratado como risco juridico alto para reuso textual, visual e estrutural sem higienizacao.

## Assumptions

- O fluxo principal a preservar e: onboarding, autenticacao, localizacao atual, busca de destino, cotacao da corrida, selecao do motorista, pagamento e historico.
- O primeiro produto do MacuxiGO e o app do passageiro; portal admin e app do motorista podem entrar depois.
- Clerk, Stripe e PostgreSQL continuam aceitos na fase inicial.
- Supabase entra como opcao de consolidacao de backend no medio prazo, nao como migracao obrigatoria imediata.
- O design final deve ser proprio do MacuxiGO e nao uma copia visual do Uber ou do tutorial.

## Explicit Non-Goals

- Nao publicar nada com o nome `Uber`, `uber`, `Ryde`, `JSM`, `JavaScript Mastery` ou qualquer marca promocional do tutorial.
- Nao manter assets zipados, imagens promocionais, README tutorializado ou links de afiliacao/cursos do upstream.
- Nao depender de API routes embutidas como backend final de producao para o app nativo.
- Nao prometer marketplace em tempo real, roteirizacao inteligente ou matching logistico avancado no MVP.

## Current Baseline Findings

### Branding and legal exposure

- `package.json` ainda usa `name: "uber"`.
- `app.json` ainda usa `name`, `slug` e `origin` associados a `uber`.
- `app/(root)/book-ride.tsx` ainda usa `merchantIdentifier="merchant.com.uber"`.
- `constants/index.ts` ainda traz copy com `Ryde`.
- `README.md` ainda replica praticamente todo o material do tutorial original.
- `uber_assets.zip` segue no repositorio e deve ser removido ou substituido por assets com autoria/licenca verificavel.

### Architecture exposure

- `lib/fetch.ts` usa `fetch(url)` diretamente com caminhos relativos, sem base URL de backend, sem contrato de erro consistente e sem tipagem de envelope.
- `app/(api)` mistura concerns de app e backend.
- `lib/map.ts` faz calculo de rota e preco no cliente, com dados simulados e chamadas diretas ao Google Directions API.
- `components/Payment.tsx` cria e confirma `payment_intent` a partir do app, sem orquestracao robusta de webhook e idempotencia como verdade final.

### Product exposure

- O app ainda parece demo/tutorial, nao produto.
- Estados de erro, vazio e carregamento ainda sao basicos.
- Os dados de motorista, veiculo e corridas ainda estao muito proximos de mock/stub.

## Design Approaches

### Option A: Conservative rebrand

Manter a estrutura atual e apenas trocar nome, copy, assets e alguns endpoints.

Pros:
- Menor custo inicial.
- Rapido para um demo privado.

Cons:
- Mantem fragilidade arquitetural.
- Mantem risco alto de regressao quando entrar backend real.
- Mantem muita semelhanca estrutural com o tutorial.

### Option B: Productized fork with clean boundaries

Manter Expo/React Native no cliente, mas transformar o projeto em um produto com design proprio, backend separado por fronteiras claras, contratos de API definidos e regras de negocio fora da UI.

Pros:
- Preserva funcionalidades do fork.
- Reduz risco juridico e tecnico.
- Facilita escala, testes e operacao.

Cons:
- Exige refatoracao de fundacao.
- Pede disciplina de fases.

### Option C: Full rebuild around Supabase platform

Migrar dados, auth e backend para uma plataforma mais consolidada, com possivel dashboard web em Next.js no futuro.

Pros:
- Menos cola manual de infraestrutura.
- Boa base para operacao, storage e SQL.

Cons:
- Escopo maior.
- Nao e a melhor primeira jogada enquanto o app ainda esta acoplado ao upstream.

## Recommended Decision

Esta recomendacao foi **superada** em 2026-04-05.

A decisao ativa passou a ser a **Option C**, executada de forma faseada para evitar um corte tecnico unico e arriscado.

## Target Product Direction

MacuxiGO deve assumir uma linguagem de produto propria: mobilidade regional, confianca operacional e navegacao clara.

### Frontend direction

- Direcao estetica: `Amazonian Wayfinding`.
- Identidade visual: azul rio + verde floresta + neutros quentes, sem remeter ao Uber.
- Tipografia: manter fonte tecnica legivel no corpo e adotar uma fonte de display propria para hero/onboarding.
- Motion: poucas animacoes, com foco em transicoes de rota, selecao de corrida e feedback de pagamento.
- UX: estados vazios, erro e carregamento mais humanos, sem parecer kit de tutorial.

### React and UI principles

- Telas pequenas e focadas.
- Hooks separados por dominio.
- Estado global apenas para sessao, localizacao, selecao de corrida e fluxo de booking.
- Server state com camada propria de API client e envelopes padronizados.
- Loading so quando nao houver dado exibivel.
- Toda acao assincrona deve ter erro visivel, retry e estado disabled.

## Target Architecture

### Mobile app

- Expo Router continua como shell de navegacao.
- React Native continua como base da UI.
- Zustand continua, mas dividido em slices menores:
- `session-store`
- `location-store`
- `ride-flow-store`
- `payment-store`

### Backend boundary

O backend nao deve continuar embutido como arquitetura final em `app/(api)`.

Recomendacao:

- Fase 1: manter os handlers atuais apenas como transicao.
- Fase 2: extrair para um servico TypeScript dedicado, com contratos e middlewares proprios.

Stack sugerida do servico:

- Node.js + TypeScript
- API REST enxuta
- PostgreSQL
- Stripe webhooks
- Clerk JWT verification

Padrao arquitetural recomendado:

- modular monolith
- dominio por modulos
- handlers finos
- services de negocio
- repositories de persistencia
- adapters para Stripe e Maps

### Future Supabase note

Supabase e uma opcao valida para consolidar Postgres, storage, SQL e funcoes no medio prazo. Nao recomendo migrar auth do app para `nextjs-supabase-auth` agora, porque o produto principal atual e Expo mobile, nao Next.js App Router.

Se no futuro existir:

- portal admin web
- dashboard operacional
- backoffice de corridas

ai sim vale usar Next.js + Supabase Auth nesse novo contexto web, nao como base do app passageiro atual.

## API Plan

### API style

REST versionada, orientada a recursos e casos de uso mobile.

### Core resources

- `users`
- `drivers`
- `vehicles`
- `ride_quotes`
- `rides`
- `payments`
- `payment_events`
- `service_areas`

### Recommended endpoints

- `GET /v1/me`
- `PATCH /v1/me`
- `GET /v1/drivers/nearby`
- `POST /v1/rides/quote`
- `POST /v1/payments/intents`
- `POST /v1/payments/webhooks/stripe`
- `POST /v1/rides`
- `GET /v1/rides`
- `GET /v1/rides/:id`

### API rules

- Nunca confiar no preco calculado no cliente.
- Toda criacao de corrida deve depender de pagamento confirmado por backend.
- Idempotency keys em operacoes de pagamento e booking.
- Envelope padrao de erro com `code`, `message`, `details`.
- Autorizacao sempre no backend, nunca apenas na UI.

## Data Model Plan

### MVP tables

- `users`
- `drivers`
- `vehicles`
- `rides`
- `ride_quote_snapshots`
- `payments`
- `payment_webhook_events`

### Data principles

- Persistir quote usada na compra para auditoria.
- Separar `payment_status` de `ride_status`.
- Nao salvar somente endereco textual; persistir latitude/longitude e label.
- Criar seeds proprias para motoristas/veiculos, sem reaproveitar imagens e nomes do tutorial.

## Legal-Safe Fork Strategy

### Mandatory changes before any public launch

1. Renomear `package.json`, `package-lock.json`, `app.json`, `scheme`, `slug`, `merchantIdentifier` e qualquer namespace interno para `MacuxiGO`.
2. Reescrever completamente `README.md` e remover referencia a tutorial, curso, afiliacao, Discord e links promocionais do upstream.
3. Remover `uber_assets.zip`.
4. Substituir onboarding texts, imagens, mock data e qualquer branding residual como `Ryde`.
5. Produzir ou licenciar assets proprios para:
- onboarding
- empty states
- avatars
- carros
- banners
6. Revisar copy, cores e iconografia para nao simular identidades de terceiros.
7. Adicionar politica interna de origem de assets e checklist de licenca.

### Practical legal note

Como o repositorio original nao mostrou arquivo de licenca visivel na inspecao realizada em 2026-04-05, o plano deve assumir postura conservadora:

- reescrever documentacao
- substituir assets
- revisar copy
- evitar reutilizacao textual extensa
- manter apenas aprendizado funcional e padroes tecnicos genericos

## Delivery Phases

### Phase 0: Detox and rename

- Renomear app para MacuxiGO em todos os manifests e pacotes.
- Trocar `merchantIdentifier`, `urlScheme` e host de origem.
- Remover README do tutorial e publicar README proprio.
- Remover `uber_assets.zip`.
- Criar inventario de assets e licencas.

Acceptance:

- Nenhuma ocorrencia de `uber`, `Ryde`, `JavaScript Mastery`, `JSM` ou links promocionais no codigo distribuivel.

### Phase 1: Foundation hardening

- Criar `api-client` com base URL por ambiente.
- Padronizar contrato de resposta e erro.
- Extrair services de auth, maps, rides e payments.
- Refatorar stores Zustand por dominio.
- Criar `.env.example` e matriz de ambientes.

Acceptance:

- Cliente mobile nao depende de `fetch` relativo sem base configurada.

### Phase 2: Booking core stabilization

- Mover cotacao e criacao de corrida para backend.
- Tornar Stripe backend-driven e webhook-driven.
- Persistir quote snapshot e status transacional.
- Trocar offsets aleatorios por seed/location policy controlada.

Acceptance:

- Fluxo `quote -> payment -> ride` consistente e auditavel.

### Phase 3: MacuxiGO UX differentiation

- Aplicar novo design system.
- Reescrever onboarding, home, find ride, confirm ride e profile.
- Melhorar estados vazios, loading e erro.
- Garantir responsividade e consistencia visual iOS/Android.

Acceptance:

- O app nao parece um clone visual do upstream.

### Phase 4: Real operations readiness

- Seeds realistas ou cadastro operacional de motoristas.
- Telemetria de erros e eventos de negocio.
- Logs de pagamento e trilha de auditoria.
- Definicao de areas de cobertura e regras tarifarias.

Acceptance:

- Time consegue operar o produto sem depender de mocks escondidos no cliente.

### Phase 5: Scale extensions

- Portal admin web.
- Chat real ou suporte.
- Atualizacao de localizacao em tempo real.
- Programas promocionais e cupons.
- Supabase ou outra consolidacao de plataforma, se fizer sentido.

## Initial Backlog

- Renomear `package.json` e `app.json` para MacuxiGO.
- Remover `merchant.com.uber` e `myapp`.
- Substituir copy `Ryde` em `constants/index.ts`.
- Criar `README` novo com posicionamento do produto.
- Remover `uber_assets.zip`.
- Criar `lib/api-client.ts` e aposentar chamadas relativas cruas.
- Definir contratos `RideQuote`, `RideBooking`, `PaymentIntentPayload`, `ApiError`.
- Mover calculo de quote para backend.
- Revisar fluxo Stripe para webhook e idempotencia.
- Criar seeds licenciadas e originais para motoristas/veiculos.

## Decision Log

- Foi decidido manter Expo/React Native porque o app atual ja esta estruturado nesse fluxo e isso preserva velocidade.
- Foi decidido nao manter a arquitetura de API embutida como destino final porque ela nao escala bem para app mobile distribuido.
- Foi decidido preservar Clerk no curto prazo para reduzir risco de migracao.
- Foi decidido tratar Supabase como opcao futura de consolidacao, e nao como obrigacao imediata.
- Foi decidido substituir branding, docs, assets e copy de forma abrangente, e nao superficial.
- Foi decidido que MacuxiGO precisa de identidade visual propria para se afastar tanto de Uber quanto do tutorial.

## Recommended Next Step

Executar primeiro a **Phase 0** e a **Phase 1** antes de qualquer nova feature. Sem isso, toda funcionalidade nova sera construida sobre uma base com risco juridico alto e acoplamento tecnico desnecessario.
