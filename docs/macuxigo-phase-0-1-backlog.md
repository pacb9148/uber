# MacuxiGO Phase 0 And Phase 1 Backlog

## Update 2026-04-05

- Este backlog continua valido como historico da limpeza inicial e do endurecimento do fork.
- A estrategia ativa do projeto mudou para Supabase-first.
- O backlog corrente de execucao esta em [docs/macuxigo-supabase-backlog.md](./macuxigo-supabase-backlog.md).

## Scope

Este backlog traduz `Phase 0` e `Phase 1` do plano principal em tarefas tecnicas pequenas, rastreaveis e executaveis.

## Phase 0

### P0-01 Rename application identifiers

- Status: completed
- Objective: remover nomes publicos e internos herdados do upstream.
- Files:
- [`package.json`](../package.json)
- [`package-lock.json`](../package-lock.json)
- [`app.json`](../app.json)
- [`app/(root)/book-ride.tsx`](../app/(root)/book-ride.tsx)
- [`components/Payment.tsx`](../components/Payment.tsx)
- Deliverables:
- nome do pacote como `macuxigo`
- `expo.name` como `MacuxiGO`
- `slug`, `scheme`, `merchantIdentifier` e `returnURL` rebatizados
- Acceptance:
- nenhuma ocorrencia de `merchant.com.uber` ou `myapp` no codigo distribuivel

### P0-02 Replace public-facing tutorial documentation

- Status: completed
- Objective: remover documentacao promocional e publicar README proprio do produto.
- Files:
- [`README.md`](../README.md)
- Deliverables:
- README curto, tecnico e proprio
- referencia ao plano e ao backlog interno
- remocao de links promocionais, tutorial, Discord e branding do upstream
- Acceptance:
- README sem `JavaScript Mastery`, `JSM`, `uber.dev` ou instrucoes de clone do upstream

### P0-03 Remove inherited bundled asset archive

- Status: completed
- Objective: retirar do repositorio o pacote zipado herdado do projeto original.
- Files:
- `uber_assets.zip`
- Acceptance:
- arquivo removido do tree do repositorio

### P0-04 Replace onboarding copy

- Status: completed
- Objective: substituir copy residual do fluxo de boas-vindas.
- Files:
- [`constants/index.ts`](../constants/index.ts)
- Deliverables:
- textos proprios do MacuxiGO
- remocao de `Ryde`
- Acceptance:
- onboarding sem termos herdados do tutorial

### P0-05 Asset provenance inventory

- Status: pending
- Objective: catalogar origem, licenca e necessidade de substituicao de imagens, icones, mock avatars e ilustracoes.
- Files:
- `assets/**`
- Deliverables:
- inventario por arquivo
- status `own`, `licensed`, `replace`, `unknown`
- Acceptance:
- nenhum asset usado em producao sem classificacao de procedencia

### P0-06 Residual brand sweep

- Status: pending
- Objective: revisar telas, textos, configs e metadados ainda nao cobertos pela limpeza inicial.
- Targets:
- `app/**`
- `components/**`
- `constants/**`
- `docs/public-facing/**` quando existirem
- Acceptance:
- nenhuma ocorrencia de `uber`, `Ryde`, `JavaScript Mastery` ou links promocionais em codigo distribuivel

## Phase 1

### P1-01 Create environment-backed API client

- Status: completed
- Objective: parar de depender de `fetch` relativo sem base configurada.
- Files:
- [`lib/fetch.ts`](../lib/fetch.ts)
- [`.env.example`](../.env.example)
- Suggested outputs:
- `lib/api-client.ts`
- `buildApiUrl()`
- envelopes padronizados de erro
- Acceptance:
- cliente mobile consegue apontar explicitamente para backend por ambiente

### P1-02 Define typed API contracts

- Status: completed
- Objective: padronizar request, response e erro da camada de API.
- Files:
- `types/**`
- `app/(api)/**`
- Suggested outputs:
- `ApiSuccess<T>`
- `ApiError`
- `CreateRideRequest`
- `CreatePaymentIntentRequest`
- `NearbyDriver`
- Acceptance:
- handlers e cliente usam contratos tipados compartilhados

### P1-03 Extract domain services from UI

- Status: pending
- Objective: remover regras de negocio do componente de interface.
- Files:
- [`components/Payment.tsx`](../components/Payment.tsx)
- [`lib/map.ts`](../lib/map.ts)
- Suggested outputs:
- `services/payment-service.ts`
- `services/ride-service.ts`
- `services/map-service.ts`
- Acceptance:
- componentes de UI apenas orquestram estado e renderizacao

### P1-04 Split Zustand stores by domain

- Status: pending
- Objective: separar responsabilidades do estado global.
- Files:
- [`store/index.ts`](../store/index.ts)
- Suggested outputs:
- `store/session-store.ts`
- `store/location-store.ts`
- `store/ride-flow-store.ts`
- `store/payment-store.ts`
- Acceptance:
- nenhuma store concentra contextos nao relacionados

### P1-05 Introduce response-state patterns in screens

- Status: pending
- Objective: alinhar telas com estados modernos de loading, erro e vazio.
- Files:
- `app/(root)/**`
- `components/**`
- Focus:
- `home`
- `find-ride`
- `confirm-ride`
- `book-ride`
- Acceptance:
- loading so sem dado util
- erro visivel com retry
- acoes async com estado disabled

### P1-06 Backend boundary decision record

- Status: pending
- Objective: registrar a fronteira de transicao entre `app/(api)` e backend extraido.
- Deliverables:
- ADR curto com:
- escopo do backend futuro
- estrategia de migracao
- contratos que permanecem estaveis
- Acceptance:
- decisao documentada antes de extracao estrutural

## Execution Order

1. P0-05
2. P0-06
3. P1-01
4. P1-02
5. P1-03
6. P1-04
7. P1-05
8. P1-06

## Immediate Next Slice

O proximo slice tecnico coerente e:

- P1-01 criar `api-client`
- P1-02 tipar envelopes de resposta
- aplicar isso primeiro em `driver`, `user` e `ride`
