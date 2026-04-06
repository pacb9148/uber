---
name: components
description: Regras para criação e organização de componentes usando shadcn/ui no projeto SIAR-WEB
---

# Skill: Componentes com shadcn/ui

Esta skill define as regras obrigatórias para criação e uso de componentes no projeto SIAR-WEB.

## Configuração do shadcn/ui

O projeto utiliza shadcn/ui com as seguintes configurações:

```json
{
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "baseColor": "slate",
    "cssVariables": true
  },
  "iconLibrary": "lucide"
}
```

---

## Tipos de Componentes

### 1. Componentes UI Globais (shadcn)
- **Local**: `src/components/ui/`
- **Origem**: Instalados via CLI do shadcn
- **Uso**: Reutilizados em todo o projeto

### 2. Componentes de Layout
- **Local**: `src/components/layout/`
- **Exemplos**: `AppLayout.tsx`, `Sidebar.tsx`, `Navbar.tsx`
- **Uso**: Estrutura global da aplicação

### 3. Componentes de Página
- **Local**: `src/pages/[Feature]/components/`
- **Uso**: Específicos para uma única página/feature

---

## Fluxo de Criação de Componentes

### Passo 1: Verificar se o Componente Já Existe

> [!IMPORTANT]
> **SEMPRE** verifique primeiro se o componente já existe no projeto ou no shadcn/ui.

```bash
# Verificar componentes shadcn já instalados
ls src/components/ui/

# Verificar componentes de layout existentes
ls src/components/layout/

# Verificar componentes de página
ls src/pages/[Feature]/components/
```

### Passo 2: Determinar o Tipo do Componente

```mermaid
flowchart TD
    A[Novo Componente?] --> B{É componente base/primitivo?}
    B -->|Sim| C{Existe no shadcn?}
    C -->|Sim| D[Instalar via npx shadcn@latest add]
    C -->|Não| E[Criar em components/ui/]
    B -->|Não| F{É usado em múltiplas páginas?}
    F -->|Sim| G{É de layout?}
    G -->|Sim| H[Criar em components/layout/]
    G -->|Não| I[Criar em components/]
    F -->|Não| J[Criar em pages/Feature/components/]
```

### Passo 3: Instalar ou Criar

#### Para componentes shadcn/ui:
```bash
# Lista de componentes disponíveis
npx shadcn@latest add --help

# Instalar um componente
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

#### Componentes shadcn Mais Usados:
| Componente | Comando |
|------------|---------|
| Button | `npx shadcn@latest add button` |
| Card | `npx shadcn@latest add card` |
| Dialog/Modal | `npx shadcn@latest add dialog` |
| Form | `npx shadcn@latest add form` |
| Input | `npx shadcn@latest add input` |
| Select | `npx shadcn@latest add select` |
| Table | `npx shadcn@latest add table` |
| Tabs | `npx shadcn@latest add tabs` |
| Toast | `npx shadcn@latest add toast` |
| Dropdown Menu | `npx shadcn@latest add dropdown-menu` |

---

## Padrão de Nomenclatura

### Arquivos
- **PascalCase** para componentes: `ClienteCard.tsx`, `SidebarFooter.tsx`
- **camelCase** para hooks: `useClientes.ts`

### Componentes

```tsx
// ✅ Correto - Nome do componente = Nome do arquivo
// Arquivo: ClienteCard.tsx
export function ClienteCard({ cliente }: ClienteCardProps) { ... }

// ✅ Correto - Props tipadas e exportadas
export interface ClienteCardProps {
  cliente: Cliente;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}
```

---

## Estrutura de Componente

### Template Padrão

```tsx
// 1. Imports
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// 2. Tipos/Interfaces
export interface ComponenteProps {
  prop1: string;
  prop2?: number;
  className?: string;
  children?: React.ReactNode;
}

// 3. Componente (function declaration, não arrow function para export)
export function Componente({ 
  prop1, 
  prop2, 
  className,
  children 
}: ComponenteProps) {
  // 4. Hooks no topo
  const [state, setState] = useState();
  
  // 5. Handlers
  const handleClick = () => { ... };
  
  // 6. Renderização
  return (
    <div className={cn("base-classes", className)}>
      {children}
    </div>
  );
}
```

---

## Regras de Composição

### ✅ CORRETO: Composição de Componentes shadcn

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ClienteCard({ cliente }: ClienteCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{cliente.nome}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{cliente.email}</p>
        <Button variant="outline">Editar</Button>
      </CardContent>
    </Card>
  );
}
```

### ❌ PROIBIDO: Recriar componentes que existem no shadcn

```tsx
// ❌ NÃO FAÇA ISSO - Button já existe no shadcn
function MeuBotao({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

// ✅ USE O COMPONENTE DO SHADCN
import { Button } from "@/components/ui/button";
<Button onClick={handleClick}>{children}</Button>
```

---

## Checklist de Criação de Componente

Antes de criar um novo componente:

- [ ] Verifiquei se já existe em `components/ui/`?
- [ ] Verifiquei se existe no shadcn para instalar?
- [ ] Determinei se é global ou específico de página?
- [ ] O nome segue PascalCase?
- [ ] Props estão tipadas com interface exportada?
- [ ] Usando `cn()` para merge de classes?
