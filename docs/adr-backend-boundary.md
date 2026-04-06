# ADR: Backend Boundary

## Status

Accepted — 2026-04-05

## Context

MacuxiGO migrou de um backend embutido em `app/(api)` (API routes do Expo Router) para uma arquitetura Supabase-first onde:

- **Auth**: Supabase Auth com sessão gerenciada pelo SDK no app mobile
- **Leituras**: Views PostgreSQL com RLS (`available_drivers`, `ride_history`) acessadas diretamente pelo Supabase client
- **Escritas sensíveis**: Edge Functions (`create-payment-sheet`, `finalize-booking`) para operações que exigem validação server-side
- **Pagamentos**: Stripe acionado exclusivamente server-side via Edge Functions

O diretório `app/(api)` foi esvaziado e não há mais handlers legados ativos.

## Decision

### Fronteira adotada

| Operação | Onde vive | Justificativa |
|---|---|---|
| Login/signup/sessão | Supabase Auth SDK | Sessão mobile nativa, sem proxy |
| Leitura de motoristas | View `available_drivers` + RLS | Leitura simples, sem lógica extra |
| Leitura de histórico | View `ride_history` + RLS | Filtro por `rider_id` via policy |
| Criação de payment intent | Edge Function | Segredo Stripe obrigatório server-side |
| Finalização do booking | Edge Function | Idempotência e validação de pagamento |
| Webhook Stripe | Edge Function (futuro) | Fonte de verdade de status |

### Diretório `app/(api)`

Deve ser removido do projeto. Qualquer handler residual é código morto.

### Backend externo

Não é necessário backend TypeScript separado neste estágio. Supabase Edge Functions cobrem os cenários atuais. Se no futuro surgir necessidade de:

- Roteirização inteligente
- Matching em tempo real
- Filas de mensageria
- Dashboard web com BFF

Então um serviço TypeScript dedicado (Node.js ou Deno) deve ser introduzido com:

- Contratos de API REST versionada
- Validação server-side completa
- Middleware de autenticação que valide JWT Supabase
- Webhooks como fonte de verdade para pagamentos

## Consequences

- O app mobile depende apenas do Supabase SDK e das Edge Functions
- Não há backend intermediário para manter
- Escalabilidade futura requer decisão explícita de quando introduzir serviço dedicado
- Edge Functions têm cold start e limites de execução que devem ser monitorados
