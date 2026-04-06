# Asset Provenance Inventory

## Status

Initial audit — 2026-04-05

## Purpose

Catalogar origem, licença e necessidade de substituição de todos os assets visuais do MacuxiGO.

## Icons (`assets/icons/`)

| File | Origin | Status | Notes |
|---|---|---|---|
| `arrow-down.png` | Fork upstream (tutorial) | `replace` | Ícone genérico, substituir por set próprio |
| `arrow-up.png` | Fork upstream | `replace` | Idem |
| `back-arrow.png` | Fork upstream | `replace` | Idem |
| `chat.png` | Fork upstream | `replace` | Idem |
| `check.png` | Fork upstream | `replace` | Idem |
| `close.png` | Fork upstream | `replace` | Idem |
| `dollar.png` | Fork upstream | `replace` | Idem |
| `email.png` | Fork upstream | `replace` | Idem |
| `eyecross.png` | Fork upstream | `replace` | Idem |
| `google.png` | Google trademark | `licensed` | Logo oficial, uso aceitável em botão OAuth |
| `home.png` | Fork upstream | `replace` | Idem |
| `list.png` | Fork upstream | `replace` | Idem |
| `lock.png` | Fork upstream | `replace` | Idem |
| `map.png` | Fork upstream | `replace` | Idem |
| `marker.png` | Fork upstream | `replace` | Substituir por marker MacuxiGO |
| `out.png` | Fork upstream | `replace` | Idem |
| `person.png` | Fork upstream | `replace` | Idem |
| `pin.png` | Fork upstream | `replace` | Idem |
| `point.png` | Fork upstream | `replace` | Idem |
| `profile.png` | Fork upstream | `replace` | Idem |
| `search.png` | Fork upstream | `replace` | Idem |
| `selected-marker.png` | Fork upstream | `replace` | Substituir por marker selecionado do MacuxiGO |
| `star.png` | Fork upstream | `replace` | Idem |
| `target.png` | Fork upstream | `replace` | Idem |
| `to.png` | Fork upstream | `replace` | Idem |

## Images (`assets/images/`)

| File | Origin | Status | Notes |
|---|---|---|---|
| `adaptive-icon.png` | Fork upstream | `replace` | Substituir por ícone do MacuxiGO |
| `check.png` | Fork upstream | `replace` | Ilustração de sucesso |
| `favicon.png` | Fork upstream | `replace` | Substituir por favicon MacuxiGO |
| `get-started.png` | Fork upstream | `replace` | Ilustração de onboarding |
| `icon.png` | Fork upstream | `replace` | App icon deve ser MacuxiGO |
| `message.png` | Fork upstream | `replace` | Ilustração de mensagem |
| `no-result.png` | Fork upstream | `replace` | Ilustração de estado vazio |
| `onboarding1.png` | Fork upstream | `replace` | Imagem de onboarding 1 |
| `onboarding2.png` | Fork upstream | `replace` | Imagem de onboarding 2 |
| `onboarding3.png` | Fork upstream | `replace` | Imagem de onboarding 3 |
| `signup-car.png` | Fork upstream | `replace` | Ilustração de cadastro |
| `splash.png` | Fork upstream | `replace` | Splash screen MacuxiGO |

## Fonts (`assets/fonts/`)

| File | Origin | Status | Notes |
|---|---|---|---|
| `Jakarta*.ttf` | Plus Jakarta Sans | `licensed` | Licença SIL Open Font License — uso livre |

## Summary

| Status | Count |
|---|---|
| `replace` | 36 |
| `licensed` | 2 (Google logo + Jakarta font) |
| `own` | 0 |
| `unknown` | 0 |

## Action Required

1. **Fase 3 (UX Differentiation)** deve produzir ou licenciar todos os 36 assets marcados como `replace`.
2. Prioridade alta: `icon.png`, `adaptive-icon.png`, `splash.png`, `favicon.png` (identidade da marca).
3. Prioridade média: `onboarding1-3.png`, `get-started.png`, `signup-car.png` (experiência de onboarding).
4. Prioridade normal: ícones genéricos (podem ser substituídos por uma icon library como Lucide ou Phosphor).
5. Nenhum asset deve ser publicado em produção sem classificação `own` ou `licensed`.
