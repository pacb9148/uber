# MacuxiGO

Aplicativo mobile de mobilidade urbana construido com React Native e Expo.

O repositorio esta em transicao de um fork tutorializado para uma base de produto propria. A limpeza inicial de branding, documentacao e acoplamentos herdados ja comecou. O objetivo e preservar o fluxo funcional do app e substituir progressivamente tudo o que nao pertence a identidade do MacuxiGO.

## Stack

- React Native
- Expo Router
- TypeScript
- Supabase Auth
- Stripe
- PostgreSQL
- Google Maps
- Zustand
- Tailwind CSS / NativeWind

## Status atual

- Branding inicial do app renomeado para `MacuxiGO`
- Documentacao publica substituida por material proprio
- Plano tecnico em [`docs/macuxigo-development-plan.md`](docs/macuxigo-development-plan.md)
- Backlog executavel de `Phase 0` e `Phase 1` em [`docs/macuxigo-phase-0-1-backlog.md`](docs/macuxigo-phase-0-1-backlog.md)

## Requisitos

- Node.js 18+
- npm 10+
- Expo CLI via `npx expo`

## Configuracao local

1. Instale dependencias:

```bash
npm install
```

2. Crie o arquivo `.env` a partir de `.env.example`.

3. Inicie o projeto:

```bash
npx expo start
```

## Variaveis de ambiente

Use o arquivo [`.env.example`](.env.example) como referencia.

Campos atuais:

- `EXPO_PUBLIC_PLACES_API_KEY`
- `EXPO_PUBLIC_DIRECTIONS_API_KEY`
- `DATABASE_URL`
- `EXPO_PUBLIC_SERVER_URL`
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`

## Estrutura atual

- `app/`: rotas do app e API routes transitorias
- `components/`: componentes de interface
- `constants/`: textos, icones e assets referenciados
- `lib/`: utilitarios, auth, mapas e fetch
- `store/`: estado global com Zustand
- `docs/`: plano de evolucao e backlog

## Direcao tecnica

- No curto prazo, o app continua em Expo Router.
- No medio prazo, a camada em `app/(api)` deve ser extraida para um servico backend com fronteiras mais claras.
- Pagamentos e cotacao de corrida devem migrar para um fluxo backend-driven.
- Assets, copy e mock data ainda precisam de substituicao completa por material proprio ou licenciado.

## Observacoes

- Este README nao replica o material promocional do upstream.
- O repositorio ainda contem tarefas pendentes de higienizacao tecnica e juridica, descritas no backlog das fases iniciais.
