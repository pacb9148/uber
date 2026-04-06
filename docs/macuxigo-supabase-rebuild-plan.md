# MacuxiGO Supabase Rebuild Plan

## Status

- Decision date: 2026-04-05
- Active strategy: Option C
- Scope posture: rebuild phaseado, sem tentar trocar auth, dados e pagamentos em um unico corte

## Why Option C Now

MacuxiGO ja limpou a parte mais critica de branding, mas a base atual ainda depende de:

- Clerk no app
- API embutida em `app/(api)`
- Neon/Postgres consumido por handlers locais
- Stripe acionado por uma fronteira ainda fraca para producao mobile

Se o objetivo agora e construir produto proprio e nao apenas endurecer o fork, vale parar de acumular refatoracoes intermediarias e iniciar a fundacao definitiva:

- Supabase Auth para sessao e identidade
- Supabase Postgres para dados operacionais
- RLS para autorizacao na camada de dados
- views/RPC para leitura mobile
- Edge Functions para casos server-side obrigatorios como Stripe e webhooks
- Next.js futuro apenas como dashboard/backoffice, sem forcar web-first no app passageiro

## Principles

- Nao fazer big bang migration.
- Congelar novas features em Clerk e em `app/(api)` salvo correcoes obrigatorias.
- Tratar Supabase como plataforma alvo e a stack atual como transicao.
- Comecar por auth, schema e leituras essenciais.
- Mover pagamentos por ultimo entre os fluxos criticos, porque exige webhook e idempotencia.

## Target Architecture

### Mobile app

- Expo Router continua como shell
- React Native continua como runtime principal
- Zustand continua apenas para estado de UI e fluxo local
- Supabase client assume sessao, perfil e queries de leitura

### Backend boundary

- Leituras simples podem vir direto de tabelas/views com RLS
- Escritas sensiveis ficam em Edge Functions:
  - criar quote
  - reservar corrida
  - criar payment intent
  - processar webhook Stripe

### Future web

- Next.js entra como dashboard operacional
- autentica via Supabase Auth
- consome o mesmo banco, policies e functions

## Phase Plan

### S0 Platform foundation

- adicionar dependencias Supabase no app
- configurar envs
- criar client tipado
- criar schema inicial com RLS e views
- registrar backlog de migracao

Acceptance:

- repo tem base tecnica minima para iniciar cortes reais para Supabase

### S1 Auth cutover

- trocar `ClerkProvider` por provider propio de sessao Supabase
- migrar `sign-in`, `sign-up`, `sign-out` e redirecionamento inicial
- remover dependencias de `useAuth` e `useUser` nas telas centrais

Acceptance:

- usuario entra, sai e recupera sessao usando Supabase Auth

### S2 Data cutover

- substituir `GET /driver` por leitura de `available_drivers`
- substituir `GET /ride/:id` por leitura de `ride_history`
- mover criacao de perfil e leitura de perfil para `profiles`
- aposentar `users.clerk_id` e dependencias do backend legado

Acceptance:

- leituras core do app saem de Supabase e nao de `app/(api)`

### S3 Payments and booking boundary

- criar Edge Function para quote
- criar Edge Function para payment intent Stripe
- criar webhook Stripe como fonte de verdade
- criar ride somente apos confirmacao de pagamento no backend

Acceptance:

- fluxo `quote -> payment -> ride` fica consistente e auditavel

### S4 Operations and dashboard

- dashboard Next.js para operadores
- seeds operacionais e onboarding de motoristas
- observabilidade e trilha de auditoria

Acceptance:

- plataforma operavel sem depender de mocks locais

## Risks

- migracao de auth sem plano de corte pode quebrar onboarding
- pagamentos nao devem ser cortados antes do backend server-side estar pronto
- o fork atual ainda tem telas acopladas a objetos de Clerk, entao o corte de auth precisa ser sistematico

## Current Execution Slice

Este turno executa apenas a fundacao da Option C:

- dependencias Supabase adicionadas
- envs novos definidos
- client Supabase scaffoldado
- auth service scaffoldado
- migration inicial criada
- backlog e plano novo documentados
