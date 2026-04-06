---
name: componentization
description: Regras e processo para componentização de código duplicado no projeto SIAR-WEB
---

# Skill: Componentização de Código

Esta skill define as regras e o processo para identificar e extrair componentes reutilizáveis no projeto SIAR-WEB.

## Por que Componentizar?

> [!IMPORTANT]
> Código duplicado é um dos principais problemas de manutenção em projetos React. Quando a mesma lógica ou UI existe em múltiplos lugares, qualquer alteração precisa ser feita em todos eles.

### Benefícios da Componentização:
- **Manutenção simplificada**: Alterações em um único lugar
- **Consistência visual**: UI padronizada em toda a aplicação
- **Menos código**: Arquivos mais curtos e focados
- **Testabilidade**: Componentes isolados são mais fáceis de testar

---

## Processo de Componentização

### Passo 1: Identificar Código Duplicado

> [!TIP]
> **SEMPRE** analise outras páginas antes de criar um novo componente. O código que você precisa pode já existir em outra página!

**Perguntas a fazer:**
1. Este bloco de UI aparece em mais de uma página?
2. A lógica é muito similar entre as páginas, diferindo apenas em detalhes?
3. Outros desenvolvedores precisarão desta mesma funcionalidade?

```bash
# Buscar por padrões similares no projeto
grep -r "CardTitle" src/pages/
grep -r "pattern específico" src/
```

### Passo 2: Analisar as Diferenças

Compare os arquivos e identifique:
- O que é **idêntico** (deve ir para o componente)
- O que é **diferente** (deve virar props ou ser mantido nas páginas)

**Exemplo prático:**
```tsx
// Página A: exibe dados de venda com botão "Editar"
// Página B: exibe dados de venda com botão "Aprovar"

// Solução: Componente VendaCard com props para ações
interface VendaCardProps {
    venda: Venda;
    actions?: React.ReactNode; // Permite customizar ações
}
```

### Passo 3: Extrair o Componente

Local do componente baseado no uso:
- **Usado em múltiplas features** → `src/components/`
- **Usado apenas em uma feature** → `src/pages/[Feature]/components/`

---

## Fluxograma de Decisão

```mermaid
flowchart TD
    A[Preciso criar nova UI] --> B{Existe código similar em outras páginas?}
    B -->|Sim| C{O código é idêntico?}
    C -->|Sim| D[Reutilize o componente existente]
    C -->|Não| E{As diferenças podem virar props?}
    E -->|Sim| F[Refatore para aceitar props e reutilize]
    E -->|Não| G[Crie componente genérico com composição]
    B -->|Não| H{Será usado em outras páginas?}
    H -->|Sim| I[Crie como componente reutilizável]
    H -->|Não| J[Pode ficar inline na página]
```

---

## Exemplo Real: Páginas de Detalhes

### Antes (código duplicado)
```
src/pages/Vendas/
├── DetalhesVenda.tsx          (~465 linhas)
└── DetalhesVendaTesouraria.tsx (~468 linhas)
```
**Problema**: ~95% do código era idêntico entre as páginas.

### Depois (componentizado)
```
src/pages/Vendas/
├── DetalhesVenda.tsx           (~230 linhas)
├── DetalhesVendaTesouraria.tsx (~235 linhas)
└── components/
    ├── VendaInfoCard.tsx       (informações principais)
    ├── ArquivosAnexadosCard.tsx (arquivos anexados)
    └── ProcessoTimelineCard.tsx (linha do tempo)
```

**Resultado**: 
- Redução de ~50% no código total
- Alterações em cards refletem em ambas as páginas
- Código mais legível e focado

---

## Onde Colocar o Componente

| Cenário | Local |
|---------|-------|
| Componente base/primitivo | `src/components/ui/` |
| Componente de layout global | `src/components/layout/` |
| Componente usado em múltiplas features | `src/components/` |
| Componente específico de uma feature | `src/pages/[Feature]/components/` |

---

## Checklist de Componentização

Antes de criar código novo:

- [ ] Busquei por código similar em outras páginas?
- [ ] Verifiquei se já existe componente reutilizável?
- [ ] Identifiquei o que é comum vs. o que é específico?
- [ ] Defini props claras para customização?
- [ ] Escolhi o local correto para o componente?
- [ ] Interfaces/Types estão exportadas?

---

## Anti-patterns a Evitar

### ❌ Copy-Paste de Páginas
```tsx
// NÃO: Copiar uma página e fazer pequenas alterações
// DetalhesVendaAdmin.tsx = cópia de DetalhesVenda.tsx com 10 linhas diferentes
```

### ❌ Componentes com Muitas Condicionais
```tsx
// NÃO: Componente que tenta fazer tudo
function Card({ tipo, isTesouraria, isAdmin, showActions, ... }) {
    if (tipo === 'A' && isTesouraria) { ... }
    if (tipo === 'B' || isAdmin) { ... }
}
```

### ✅ Composição
```tsx
// SIM: Componente base + composição para customização
function VendaCard({ venda, children }: VendaCardProps) {
    return (
        <Card>
            <VendaInfo venda={venda} />
            {children} {/* Ações customizadas */}
        </Card>
    );
}

// Uso
<VendaCard venda={venda}>
    <Button>Editar</Button>
    <Button>Aprovar</Button>
</VendaCard>
```
