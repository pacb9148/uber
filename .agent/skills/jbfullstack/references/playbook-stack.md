# Playbook Stack

## Checklist De Feature End-To-End

1. Definir criterio de aceite e fluxo principal.
2. Modelar dados no PostgreSQL com migration.
3. Definir contrato da API com validacao de entrada.
4. Garantir autenticacao e autorizacao com Supabase Auth e RLS.
5. Implementar logica de negocio no backend.
6. Integrar Stripe, Supabase Edge Functions ou Google Maps quando necessario.
7. Implementar UI no React Native/Expo com NativeWind.
8. Organizar estado no Zustand por dominio.
9. Tratar loading, erro, retry e estado vazio.
10. Executar lint, typecheck, testes e smoke manual.

## Arquitetura Recomendada

- `app/mobile`: telas, navegacao e componentes visuais.
- `app/state`: stores Zustand por contexto de dominio.
- `app/services`: cliente de API, wrappers Stripe/Maps.
- `backend/api`: handlers, validadores e middlewares.
- `backend/domain`: regras de negocio puras.
- `backend/db`: migrations, queries e repositorios.

## Seguranca Minima

- Validar sessao Supabase em toda operacao protegida.
- Nao expor segredo Stripe no app mobile.
- Assinar e validar webhook Stripe no backend.
- Sanitizar e validar entrada antes de persistir no PostgreSQL.
- Restringir dados sensiveis em logs.

## Qualidade

- Cobrir fluxos criticos com teste automatizado.
- Verificar fluxo de falha de pagamento.
- Verificar fallback quando permissao de localizacao for negada.
- Revisar regressao visual em telas principais.
- Medir performance em tela com mapa e lista simultanea.

## Orquestracao Paralela

- Nomeie um manager para definir escopo, dependencias e checkpoints.
- Separe entregas por dominio e por write-set, nao apenas por tema funcional.
- Nao compartilhe o mesmo arquivo entre agentes sem integracao explicita do manager.
- Faça convergencia de tipos compartilhados e contratos no checkpoint, nao em paralelo cego.
- Atualize o plano de acao ao fim de cada fase com status, bloqueios e proximo passo.
