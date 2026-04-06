# Supabase Foundation

Este diretorio marca a migracao do MacuxiGO para uma base Supabase-first.

## Escopo Inicial

- Auth com `auth.users`
- dados operacionais em `public.*`
- RLS como fronteira primaria de autorizacao
- views de leitura para `available_drivers` e `ride_history`
- Edge Functions para Stripe e booking server-side

## Arquivos

- `migrations/20260405_000001_init_macuxigo.sql`: schema inicial, trigger de perfil, RLS e views
- `migrations/20260405_000002_secure_public_views.sql`: ajuste das views publicas para leitura segura no app autenticado
- `functions/create-payment-sheet/index.ts`: cria customer, ephemeral key e payment intent com metadata do booking
- `functions/finalize-booking/index.ts`: valida `payment_intent` concluido e persiste corrida e pagamento

## Segredos E Deploy

- `SUPABASE_SERVICE_ROLE_KEY`: necessario nas Edge Functions para leitura administrativa e persistencia segura
- `STRIPE_SECRET_KEY`: necessario para criar e consultar `payment_intents`
- publique `create-payment-sheet` e `finalize-booking` antes de validar checkout no app

## Proximo Passo Operacional

1. Criar ou vincular um projeto Supabase
2. Aplicar as migrations `20260405_000001_init_macuxigo.sql` e `20260405_000002_secure_public_views.sql`
3. Configurar:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `STRIPE_SECRET_KEY`
4. Publicar as Edge Functions de pagamento e booking
5. Validar fluxo de auth, selecao de motorista, checkout e criacao de corrida em ambiente real
