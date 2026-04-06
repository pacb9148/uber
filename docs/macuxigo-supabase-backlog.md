# MacuxiGO Supabase Backlog

## Scope

Backlog executavel da migracao para a estrategia Supabase-first.

## S0 Foundation

### S0-01 Add Supabase mobile dependencies

- Status: completed
- Objective: preparar o app Expo para cliente Supabase nativo
- Files:
- [`package.json`](../package.json)
- [`package-lock.json`](../package-lock.json)
- Deliverables:
- `@supabase/supabase-js`
- `expo-sqlite`
- `react-native-url-polyfill`

### S0-02 Add Supabase environment contract

- Status: completed
- Objective: explicitar configuracao minima de plataforma
- Files:
- [`.env.example`](../.env.example)
- Deliverables:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### S0-03 Create typed Supabase client scaffold

- Status: completed
- Objective: estabelecer base de acesso padronizado no app
- Files:
- [`lib/supabase.ts`](../lib/supabase.ts)
- [`lib/supabase-auth.ts`](../lib/supabase-auth.ts)
- [`types/database.ts`](../types/database.ts)
- Acceptance:
- client tipado e pronto para auth/session/query

### S0-04 Create initial Supabase schema

- Status: completed
- Objective: definir modelo inicial de auth, perfil, motorista, corrida e pagamento
- Files:
- [`supabase/migrations/20260405_000001_init_macuxigo.sql`](../supabase/migrations/20260405_000001_init_macuxigo.sql)
- [`supabase/README.md`](../supabase/README.md)
- Acceptance:
- schema inicial com RLS, trigger de perfil e views de leitura

### S0-05 Register architectural pivot

- Status: completed
- Objective: registrar que Option C virou a estrategia ativa
- Files:
- [`docs/macuxigo-supabase-rebuild-plan.md`](./macuxigo-supabase-rebuild-plan.md)
- [`docs/macuxigo-development-plan.md`](./macuxigo-development-plan.md)

## S1 Auth Cutover

### S1-01 Replace app root auth provider

- Status: completed
- Objective: retirar `ClerkProvider` do bootstrap do app
- Targets:
- [`app/_layout.tsx`](../app/_layout.tsx)
- [`app/index.tsx`](../app/index.tsx)
- Acceptance:
- sessao do app depende de Supabase Auth

### S1-02 Replace sign-in and sign-up flows

- Status: completed
- Objective: migrar autenticacao email/senha para Supabase
- Targets:
- [`app/(auth)/sign-in.tsx`](<../app/(auth)/sign-in.tsx>)
- [`app/(auth)/sign-up.tsx`](<../app/(auth)/sign-up.tsx>)
- [`components/OAuth.tsx`](../components/OAuth.tsx)
- Acceptance:
- usuario entra e cria conta sem Clerk

### S1-03 Remove Clerk consumers from core screens

- Status: completed
- Objective: cortar dependencia de `useAuth` e `useUser`
- Targets:
- [`app/(root)/(tabs)/home.tsx`](<../app/(root)/(tabs)/home.tsx>)
- [`app/(root)/(tabs)/profile.tsx`](<../app/(root)/(tabs)/profile.tsx>)
- [`app/(root)/(tabs)/rides.tsx`](<../app/(root)/(tabs)/rides.tsx>)
- [`app/(root)/book-ride.tsx`](<../app/(root)/book-ride.tsx>)
- [`components/Payment.tsx`](../components/Payment.tsx)

## S2 Data Cutover

### S2-01 Replace nearby drivers read path

- Status: completed
- Objective: sair de `GET /(api)/driver` para leitura Supabase
- Targets:
- [`components/Map.tsx`](../components/Map.tsx)
- [`lib/supabase-queries.ts`](../lib/supabase-queries.ts)
- [`supabase/migrations/20260405_000002_secure_public_views.sql`](../supabase/migrations/20260405_000002_secure_public_views.sql)
- `available_drivers`

### S2-02 Replace ride history read path

- Status: completed
- Objective: sair de `GET /(api)/ride/:id` para leitura Supabase
- Targets:
- [`app/(root)/(tabs)/home.tsx`](<../app/(root)/(tabs)/home.tsx>)
- [`app/(root)/(tabs)/rides.tsx`](<../app/(root)/(tabs)/rides.tsx>)
- [`lib/supabase-queries.ts`](../lib/supabase-queries.ts)
- `ride_history`

### S2-03 Remove legacy embedded user API

- Status: completed
- Objective: aposentar criacao e leitura de usuario via `app/(api)/user`
- Targets:
- [`app/(api)/user+api.ts`](<../app/(api)/user+api.ts>)
- [`lib/auth.ts`](../lib/auth.ts)
- [`lib/supabase-auth.ts`](../lib/supabase-auth.ts)

## S3 Payments and Booking

### S3-01 Move Stripe create/confirm to Edge Functions

- Status: completed
- Objective: tirar Stripe do backend embutido
- Targets:
- [`components/Payment.tsx`](../components/Payment.tsx)
- [`lib/supabase-booking.ts`](../lib/supabase-booking.ts)
- [`supabase/functions/create-payment-sheet/index.ts`](../supabase/functions/create-payment-sheet/index.ts)
- [`supabase/functions/finalize-booking/index.ts`](../supabase/functions/finalize-booking/index.ts)

### S3-02 Create booking workflow around verified payment

- Status: completed
- Objective: garantir que corrida so nasce com pagamento confirmado server-side
- Targets:
- [`components/Payment.tsx`](../components/Payment.tsx)
- [`lib/supabase-booking.ts`](../lib/supabase-booking.ts)
- [`supabase/functions/finalize-booking/index.ts`](../supabase/functions/finalize-booking/index.ts)

## Recommended Next Slice

1. Definir `SUPABASE_ACCESS_TOKEN`, `project-ref` e publicar migration + Edge Functions no projeto Supabase remoto.
2. Corrigir erros de `lint` pendentes (majoritariamente Prettier line endings/import-order e `import/no-unresolved` em `lib/supabase.ts`).
3. Executar validacao E2E real (auth, selecao de motorista, pagamento e criacao de corrida) apos deploy e configuracao de segredos.
