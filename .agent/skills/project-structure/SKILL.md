---
name: project-structure
description: Regras de estrutura de pastas, organização de arquivos e limites de código para o projeto SIAR-WEB
---

# Skill: Estrutura do Projeto

Esta skill define as regras obrigatórias para a organização e estrutura do projeto SIAR-WEB.

## Estrutura de Pastas

```
src/
├── assets/           # Imagens, ícones e arquivos estáticos
├── components/       # Componentes reutilizáveis
│   ├── ui/           # Componentes shadcn/ui (globais)
│   └── layout/       # Componentes de layout (Sidebar, Navbar, etc.)
├── hooks/            # Custom hooks React
├── lib/              # Utilitários e funções auxiliares
├── pages/            # Páginas da aplicação (views)
│   └── [Feature]/    # Pasta por feature (ex: Clientes/, Dashboard/)
│       ├── index.tsx           # Página principal
│       └── components/         # Componentes específicos da página
├── routes/           # Configuração de rotas
├── services/         # Serviços de API e comunicação externa
└── models/           # Interface de Entidades e DTOs (Globais)
```

## Regras de Organização de Pastas

### 1. Páginas (pages/)
- **OBRIGATÓRIO**: Cada feature deve ter sua própria pasta dentro de `pages/`
- **OBRIGATÓRIO**: O arquivo principal da página deve ser `index.tsx`
- Componentes usados apenas naquela página devem ficar em `pages/[Feature]/components/`
- Exemplo: `pages/Clientes/`, `pages/Dashboard/`

### 2. Componentes (components/)
- `components/ui/` - Apenas componentes do shadcn/ui (gerenciados automaticamente)
- `components/layout/` - Componentes de layout global (AppLayout, Sidebar, Navbar)
- Componentes globais reutilizáveis em múltiplas features devem ficar em `components/`

### 3. Services (services/)
- Um arquivo de service por entidade/domínio
- Nomenclatura: `[entidade]Service.ts` (ex: `clienteService.ts`)

---

## Regras de Limite de Linhas

### Limites por Tipo de Arquivo

| Tipo de Arquivo | Limite Máximo | Ação se Exceder |
|-----------------|---------------|-----------------|
| Páginas (pages/) | **150 linhas** | Extrair lógica para hooks/services |
| Componentes UI | **100 linhas** | Dividir em subcomponentes |
| Hooks | **80 linhas** | Dividir em hooks menores |
| Services | **200 linhas** | Dividir por responsabilidade |

### Como Verificar
```bash
# Verificar linhas de um arquivo
wc -l src/pages/**/*.tsx
```

---

## Separação de Lógica e Renderização

> [!IMPORTANT]
> Páginas devem conter APENAS lógica de renderização. Toda lógica de negócios deve ser extraída.

### ❌ PROIBIDO em Páginas de Renderização

```tsx
// ❌ NÃO FAÇA ISSO em páginas
function ClientesPage() {
  // ❌ Lógica de fetch direta
  const [clientes, setClientes] = useState([]);
  useEffect(() => {
    fetch('/api/clientes').then(r => r.json()).then(setClientes);
  }, []);

  // ❌ Funções de transformação de dados
  const formatarCPF = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  // ❌ Validações
  const validarFormulario = () => { ... };
}
```

### ✅ CORRETO para Páginas de Renderização

```tsx
// ✅ FAÇA ASSIM
function ClientesPage() {
  // ✅ Use hooks customizados para lógica
  const { clientes, isLoading, error } = useClientes();
  
  // ✅ Use services para operações
  const handleDelete = (id: string) => clienteService.delete(id);

  // ✅ Página contém apenas JSX de renderização
  return (
    <div>
      {isLoading && <Loading />}
      {error && <ErrorMessage error={error} />}
      {clientes.map(cliente => (
        <ClienteCard key={cliente.id} cliente={cliente} onDelete={handleDelete} />
      ))}
    </div>
  );
}
```

### Onde Colocar a Lógica Extraída

| Tipo de Lógica | Local | Exemplo |
|----------------|-------|---------|
| Fetch de dados | `hooks/` | `useClientes.ts` |
| Mutações/CRUD | `services/` | `clienteService.ts` |
| Formatação | `lib/` | `lib/formatters.ts` |
| Validação | `lib/` | `lib/validators.ts` |
| Estado complexo | `hooks/` | `useClienteForm.ts` |

---

## Checklist de Revisão

Antes de criar/modificar arquivos, verifique:

- [ ] O arquivo está na pasta correta?
- [ ] O número de linhas está dentro do limite?
- [ ] A página contém apenas lógica de renderização?
- [ ] Hooks e services estão separados corretamente?
- [ ] Componentes específicos da página estão em `pages/[Feature]/components/`?
