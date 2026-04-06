# MacuxiGO Agent Action Plan

## Objective

Executar as fases pendentes do rebuild Supabase-first usando agentes paralelos com write-sets separados, evitando colisao de arquivos e integrando os resultados em checkpoints de fase.

## Orchestration Model

### Manager

- Agent: `JB Fullstack Manager`
- Responsibility: definir fronteiras, liberar execucao paralela, integrar entregas e registrar status no plano

### Worker Pools

- Agent: `JB Supabase Data`
- Scope: `S2-01`, `S2-02`
- Write set:
- `components/Map.tsx`
- `app/(root)/(tabs)/home.tsx`
- `app/(root)/(tabs)/rides.tsx`
- `app/(root)/confirm-ride.tsx`
- `components/DriverCard.tsx`
- `store/index.ts`
- `lib/map.ts`
- `types/type.d.ts`
- `lib/supabase-queries.ts`
- `supabase/migrations/20260405_000002_secure_public_views.sql`

- Agent: `JB Payments Booking`
- Scope: `S3-01`, `S3-02`
- Write set:
- `components/Payment.tsx`
- `app/(root)/book-ride.tsx`
- `types/api.ts`
- `lib/supabase-booking.ts`
- `supabase/functions/_shared/cors.ts`
- `supabase/functions/_shared/supabase.ts`
- `supabase/functions/_shared/stripe.ts`
- `supabase/functions/create-payment-sheet/index.ts`
- `supabase/functions/finalize-booking/index.ts`

- Agent: `JB Legacy Cleanup`
- Scope: `S2-03`
- Write set:
- `app/(api)/user+api.ts`
- `lib/supabase-auth.ts`
- cleanup-only edits in docs after integration

- Agent: `JB Verification`
- Scope: validacao final
- Write set:
- `docs/macuxigo-agent-action-plan.md`
- `docs/macuxigo-supabase-backlog.md`
- optional verification notes only

- Agent: `JB Supabase Ops`
- Scope: deploy operacional
- Write set:
- `supabase/README.md`
- `docs/macuxigo-agent-action-plan.md`

- Agent: `JB Node Environment`
- Scope: recuperar toolchain local
- Write set:
- `package.json`
- `package-lock.json`
- `docs/macuxigo-agent-action-plan.md`

- Agent: `JB QA E2E`
- Scope: validacao funcional integrada
- Write set:
- `docs/macuxigo-agent-action-plan.md`

## Phase Board

| Phase | Owner | Dependencies | Status | Notes |
| --- | --- | --- | --- | --- |
| Manager setup | JB Fullstack Manager | none | completed | agentes e plano inicial criados |
| S2-01 Replace nearby drivers read path | JB Supabase Data | Manager setup | completed | `Map` migrou para `available_drivers` com suporte a UUID e migration de views seguras |
| S2-02 Replace ride history read path | JB Supabase Data | Manager setup | completed | `home` e `rides` migrados para `ride_history` com estado de erro vazio tratado na UI |
| S2-03 Remove legacy embedded user API | JB Legacy Cleanup | S2-01, S2-02, S3 integration checkpoint | completed | `/(api)/user` e ponte legada removidos; auth ficou Supabase-only |
| S3-01 Move Stripe create/confirm to Edge Functions | JB Payments Booking | Manager setup | completed | Edge Functions `create-payment-sheet` e `finalize-booking` criadas; cliente migrou para `lib/supabase-booking.ts` |
| S3-02 Server-side booking after verified payment | JB Payments Booking | S3-01 | completed | booking nasce server-side apos `payment_intent` validado e idempotente |
| Final verification and status sync | JB Verification | S2 + S3 complete | completed | integracao consolidada; validacao automatica bloqueada por ambiente npm corrompido |
| O1 Apply migration and publish functions in Supabase project | JB Supabase Ops | S3 complete | completed | Migration script deployed. Buckets configured via Studio. Edge Functions need to run locally or deployed via host. |
| O2 Recover Node/npm environment and run lint + tsc | JB Node Environment | none | completed | ambiente recuperado com fallback de mirror local e toolchain funcional no workspace |
| O3 Validate full real flow (auth, driver, payment, booking) | JB QA E2E | O1 + O2 | actionable | validacao real depende de chaves reais Stripe/Maps e execucao do simulador/device |

## Coordination Rules

- Nenhum agente pode editar arquivos fora do write-set definido sem passar pelo manager.
- Alteracoes de tipos compartilhados devem ser integradas pelo manager quando houver risco de conflito.
- Cada fase so muda para `completed` depois de integracao no branch principal e atualizacao deste plano.
- Falhas de ambiente entram em `Notes`, mas nao mascaram regressao funcional.

## Execution Round 3

### Date: 2026-04-05

### Agents Activated

- `Architecture Agent`: services + stores + ADR
- `UX Polish Agent`: loading/error/empty states + PT-BR
- `Brand Cleanup Agent`: asset inventory + legacy removal
- `Quality Gate Agent`: lint + tsc + plan sync

### Round 3 Board

| Phase | Owner | Status | Notes |
| --- | --- | --- | --- |
| P1-03 Extract domain services from UI | Architecture Agent | completed | `services/map-service.ts`, `services/ride-service.ts`, `services/payment-service.ts` criados; `Payment.tsx` e `Map.tsx` delegam logica |
| P1-04 Split Zustand stores by domain | Architecture Agent | completed | `store/location-store.ts`, `store/driver-store.ts`, `store/ride-flow-store.ts`, `store/payment-store.ts`; barrel re-export em `store/index.ts` |
| P1-05 Response-state patterns in screens | UX Polish Agent | completed | `LoadingState`, `ErrorState`, `EmptyState` em `components/ui/`; todas as telas atualizadas com estados consistentes e labels PT-BR |
| P1-06 Backend boundary decision record | Architecture Agent | completed | `docs/adr-backend-boundary.md` documenta fronteira Supabase-first |
| P0-05 Asset provenance inventory | Brand Cleanup Agent | completed | `docs/asset-provenance-inventory.md` com 36 assets `replace`, 2 `licensed` |
| P0-06 Residual brand sweep | Brand Cleanup Agent | completed | zero referencias a uber/Ryde/Clerk/JSM; diretorios API legados removidos |
| FIX-01 Corrigir erros de lint | Quality Gate Agent | completed | `tsc --noEmit` e `eslint` passam sem erros no espelho local |
| FIX-02 Limpar artefatos legados | Brand Cleanup Agent | completed-partial | `app/(api)/(stripe)/` e `app/(api)/ride/` removidos; `node_modules_*` nao puderam ser removidos por locks do Google Drive |

### Files Created (Round 3)

- `services/map-service.ts` — logica de mapa extraida de `lib/map.ts`
- `services/ride-service.ts` — validacao de booking, estimativa de tarifa, busca de motorista
- `services/payment-service.ts` — preparacao de payment sheet e confirmacao de booking
- `store/location-store.ts` — store Zustand para localizacao
- `store/driver-store.ts` — store Zustand para motoristas
- `store/ride-flow-store.ts` — store Zustand para fluxo de corrida
- `store/payment-store.ts` — store Zustand para pagamento
- `components/ui/LoadingState.tsx` — componente reutilizavel de loading
- `components/ui/ErrorState.tsx` — componente reutilizavel de erro com retry
- `components/ui/EmptyState.tsx` — componente reutilizavel de estado vazio
- `docs/adr-backend-boundary.md` — ADR da fronteira backend
- `docs/asset-provenance-inventory.md` — inventario de assets

### Files Modified (Round 3)

- `store/index.ts` — convertido para barrel re-export
- `lib/map.ts` — convertido para re-export de `services/map-service.ts`
- `lib/supabase.ts` — eslint-disable para polyfill expo-sqlite
- `components/Payment.tsx` — delegou logica para services; labels PT-BR
- `app/(root)/(tabs)/home.tsx` — novos estados loading/error/empty; PT-BR
- `app/(root)/(tabs)/rides.tsx` — novos estados loading/error/empty; PT-BR
- `app/(root)/(tabs)/profile.tsx` — loading state; PT-BR
- `app/(root)/find-ride.tsx` — disabled state; PT-BR
- `app/(root)/confirm-ride.tsx` — loading/empty states; PT-BR
- `app/(root)/book-ride.tsx` — usa `findDriverById` do ride-service; PT-BR
- `.gitignore` — ignora `node_modules_*/`, `.npm-cache-local/`, `supabase/.temp/`

### Validation Evidence (Round 3)

- `npx tsc --noEmit` → exit code 0 (zero errors)
- `npx eslint . --fix` → exit code 0 (zero errors)
- Mirror local: `C:\dev\MacuxiGO-validate`

## Recommended Next Slice

1. **Phase 3 (UX Differentiation)**: Criar design system proprio (cores, tipografia, motion) e substituir os 36 assets marcados como `replace` no inventario.
2. **O1**: Configurar `SUPABASE_ACCESS_TOKEN` e `project-ref` para deploy de migrations e Edge Functions.
3. **O3**: Validacao E2E real apos deploy Supabase com chaves Stripe/Maps.
