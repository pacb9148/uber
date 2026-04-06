---
name: jbfullstack
description: Desenvolvimento full stack para apps mobile com React Native e Expo, incluindo autenticacao com Supabase Auth, pagamentos Stripe, PostgreSQL, Google Maps, gerenciamento de estado com Zustand e UI com Tailwind CSS/NativeWind. Use quando implementar features end-to-end, corrigir bugs entre app e backend, projetar APIs e banco, integrar pagamentos, autenticacao, mapas/geolocalizacao ou padronizar arquitetura nessa stack.
---

# JBFULLSTACK

Entregue funcionalidades mobile full stack de ponta a ponta nessa stack com foco em simplicidade, seguranca e qualidade de producao.

## Siga Este Fluxo

1. Defina comportamento esperado, fluxo principal e criterios de aceite.
2. Modele o contrato antes do codigo:
   - Estruture schema PostgreSQL com tabelas, constraints e indices.
   - Defina request, response e codigos HTTP da API.
   - Estabeleca autenticacao e autorizacao com Supabase Auth e RLS.
3. Implemente o backend primeiro para destravar integracao:
   - Valide entrada.
   - Aplique regras de negocio.
   - Integre Stripe, Supabase Edge Functions ou Google Maps quando necessario.
4. Implemente o app React Native e Expo:
   - Monte telas e componentes com Tailwind CSS e NativeWind.
   - Organize estado global com slices pequenas de Zustand.
   - Trate loading, erro, retry e estado vazio nas chamadas de API.
5. Integre o fluxo end-to-end:
   - Valide sessao Supabase no backend ou nas Edge Functions.
   - Garanta idempotencia e webhooks como fonte de verdade no Stripe.
   - Trate permissoes e fallback de localizacao no Maps.
6. Valide qualidade antes de concluir:
   - Rode lint, typecheck, testes e smoke manual.
   - Revise PII, segredos e logs.
   - Verifique comportamento sob latencia e falhas de rede.

## Padroes Por Tecnologia

### React Native + Expo

- Priorize componentes reutilizaveis e telas finas.
- Mantenha logica de dominio fora da camada visual.
- Use recursos nativos do Expo antes de adicionar dependencias extras.

### Supabase Auth

- Valide autenticacao no backend ou nas Edge Functions, nao apenas no app.
- Mapeie `auth.uid()` para entidades de dominio no PostgreSQL.
- Proteja leitura e escrita com RLS e autorizacao explicita.

### Stripe

- Crie e confirme pagamentos no backend.
- Use `payment_intent` e `setup_intent` conforme o caso.
- Trate webhooks como fonte de verdade para status final.
- Implemente idempotencia para evitar cobranca duplicada.

### PostgreSQL

- Normalize ate onde fizer sentido pratico.
- Crie indices para filtros e joins usados de fato.
- Use migrations versionadas e reversiveis.

### Google Maps

- Trate permissao negada e localizacao indisponivel.
- Otimize render de markers e regioes para evitar travamentos.
- Encapsule a integracao em um servico para facilitar teste e mock.

### Zustand

- Crie stores pequenas por dominio.
- Evite guardar estado derivavel.
- Centralize acoes assincronas e tratamento de erro.

### Tailwind CSS (NativeWind)

- Padronize tokens de cor, espacamento e tipografia.
- Evite repeticao de classes criando componentes utilitarios.
- Mantenha consistencia visual entre iOS e Android.

## Mantenha Estas Regras

- Prefira alteracoes incrementais em vez de refactors amplos.
- Documente decisoes tecnicas quando houver trade-off.
- Nao acople UI a detalhes de infraestrutura.
- Garanta observabilidade minima em erros criticos de pagamento e autenticacao.

## Modo Multiagente

- Use `agents/manager.yaml` para orquestrar fases, fronteiras e checkpoints.
- Divida trabalho por write-set fechado para evitar colisao entre agentes.
- Use `agents/supabase-data.yaml` para leitura de dados e adaptacao de tipos compartilhados.
- Use `agents/payments-booking.yaml` para Stripe, Edge Functions e booking server-side.
- Use `agents/legacy-cleanup.yaml` para remover pontes legadas e arquivos mortos apos integracao.
- Use `agents/verification.yaml` para validar a integracao final e registrar status no plano.
- Registre cada fase concluida em `docs/macuxigo-agent-action-plan.md` e sincronize o backlog.

## Carregue Referencias Sob Demanda

- Leia [playbook-stack.md](references/playbook-stack.md) ao definir arquitetura, seguranca, validacao e testes dessa stack.
- Atualize o playbook quando um padrao novo se repetir em 3 ou mais tarefas.
