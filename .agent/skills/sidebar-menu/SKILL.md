---
name: sidebar-menu
description: Guia para criação e configuração de menus e submenus na sidebar do projeto SIAR-WEB
---

# Sidebar Menu Skill

Este guia descreve como gerenciar, criar e configurar os itens de menu e submenu na sidebar do projeto.

## Estrutura de Arquivos

Toda a configuração dos itens de menu está centralizada em:
`src/config/menuItems.tsx`

O componente de renderização da sidebar está em:
`src/components/layout/Sidebar.tsx`

## Interface MenuItem

A estrutura de dados para um item de menu é definida pela interface `MenuItem`:

```typescript
export interface MenuItem {
    name: string;        // Nome exibido no menu
    icon: React.ReactNode; // Ícone do menu (Lucide React)
    link: string;        // Rota de navegação (use '#' se tiver filhos)
    children?: {         // Array opcional de submenus
        name: string;    // Nome do submenu
        link: string;    // Rota do submenu
    }[];
}
```

## Como Adicionar um Novo Menu Principal

Para adicionar um novo item ao menu principal, adicione um novo objeto ao array `menuItems` em `src/config/menuItems.tsx`.

### Exemplo: Menu Simples (Sem Submenu)

```typescript
import { LayoutDashboard } from 'lucide-react';

// ... dentro do array menuItems
{
    name: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    link: '/dashboard',
},
```

### Exemplo: Menu com Submenus

Para criar um menu que se expande para mostrar opções adicionais:

1. Defina o `link` como `'#'` (ou uma rota base se desejado, mas `'#'` é comum para containers).
2. Adicione a propriedade `children`.

```typescript
import { Users } from 'lucide-react';

// ... dentro do array menuItems
{
    name: 'Clientes',
    icon: <Users className="w-5 h-5" />,
    link: '#',
    children: [
        { name: 'Novo Cadastro', link: '/clientes/novo' },
        { name: 'Listar Clientes', link: '/clientes/lista' }
    ]
}
```

## Ícones

O projeto utiliza a biblioteca `lucide-react` para ícones.
1. Importe o ícone desejado no topo do arquivo `src/config/menuItems.tsx`.
2. Utilize-o na propriedade `icon` com a classe `w-5 h-5` para manter a consistência visual.

```typescript
import { Settings } from 'lucide-react';
```

## Comportamento da Sidebar

- **Colapso**: A sidebar pode ser expandida ou colapsada. Quando colapsada, apenas os ícones são mostrados.
- **Submenus**:
    - Ao clicar em um menu pai, ele expande/colapsa seus filhos.
    - Se a sidebar estiver colapsada, clicar em um menu com filhos expandirá a sidebar automaticamente para mostrar os submenus.
- **Item Ativo**: O item de menu (ou pai) é destacado automaticamente se a rota atual corresponder ao `link` do item ou de qualquer um de seus filhos.

## Boas Práticas

1. **Agrupamento**: Agrupe funcionalidades relacionadas sob um mesmo menu pai (ex: Vendas > Nova, Listar).
2. **Nomes Curtos**: Mantenha os nomes dos menus curtos e descritivos para evitar quebras de linha indesejadas.
3. **Ícones Semânticos**: Escolha ícones que representem claramente a função do menu.
