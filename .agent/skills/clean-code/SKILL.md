---
name: clean-code
description: Princípios e regras de Clean Code para o projeto SIAR-WEB
---

# Skill: Clean Code

Esta skill define os princípios de Clean Code obrigatórios para o projeto SIAR-WEB.

---

## Princípios Fundamentais

### 1. Nomes Significativos

> [!IMPORTANT]
> Nomes devem revelar a intenção. Se um nome precisa de comentário, ele não é bom o suficiente.

#### ✅ Bons Nomes

```tsx
// Variáveis
const clientesAtivos = clientes.filter(c => c.ativo);
const diasDesdeUltimoAcesso = calcularDiasDesde(ultimoAcesso);
const temPermissaoDeEdicao = usuario.role === 'admin';

// Funções
function buscarClientePorCpf(cpf: string): Cliente { }
function validarFormularioCadastro(dados: FormData): ValidationResult { }
function formatarCpfParaExibicao(cpf: string): string { }

// Componentes
function ClienteListaVazia() { }
function BotaoExcluirComConfirmacao() { }
```

#### ❌ Nomes Ruins

```tsx
// ❌ Abreviações obscuras
const cliAtv = clientes.filter(c => c.a);
const d = calcularDias(dt);

// ❌ Nomes genéricos
function processar(data: any) { }
function handleClick() { } // O que foi clicado?
const temp = calcularAlgo();

// ❌ Prefixos desnecessários
const theCliente = { };
const aListaDeClientes = [];
```

---

### 2. Funções Pequenas e Focadas

#### Regras
- **Máximo 20 linhas** por função
- **Uma única responsabilidade**
- **Poucos parâmetros** (ideal: 0-2, máximo: 3)

#### ✅ Correto: Funções Focadas

```tsx
// Cada função faz UMA coisa
function validarCpf(cpf: string): boolean {
  const cpfLimpo = removerCaracteresEspeciais(cpf);
  return cpfLimpo.length === 11 && verificarDigitosVerificadores(cpfLimpo);
}

function formatarCpf(cpf: string): string {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function buscarClientePorCpf(cpf: string): Promise<Cliente> {
  const cpfValidado = validarCpf(cpf);
  if (!cpfValidado) throw new Error('CPF inválido');
  return clienteService.buscarPorCpf(cpf);
}
```

#### ❌ Errado: Função Fazendo Múltiplas Coisas

```tsx
// ❌ Esta função faz MUITAS coisas
function processarCliente(cpf: string, nome: string, email: string) {
  // Validação
  if (cpf.length !== 11) throw new Error('CPF inválido');
  // Formatação
  const cpfFormatado = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  // Busca
  const clienteExistente = await fetch(`/api/clientes/${cpf}`);
  // Criação
  if (!clienteExistente) {
    await fetch('/api/clientes', { method: 'POST', body: JSON.stringify({ cpf, nome, email }) });
  }
  // Notificação
  toast.success('Cliente processado');
}
```

---

### 3. DRY (Don't Repeat Yourself)

#### ✅ Extrair Lógica Repetida

```tsx
// lib/formatters.ts
export function formatarCpf(cpf: string): string {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

export function formatarCnpj(cnpj: string): string {
  return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}

export function formatarDocumento(doc: string): string {
  const docLimpo = doc.replace(/\D/g, '');
  return docLimpo.length === 11 ? formatarCpf(docLimpo) : formatarCnpj(docLimpo);
}
```

---

### 4. Early Return

> [!TIP]
> Use early return para evitar aninhamento excessivo e melhorar legibilidade.

#### ✅ Com Early Return

```tsx
function calcularDesconto(cliente: Cliente): number {
  if (!cliente.ativo) return 0;
  if (cliente.tipo === 'vip') return 0.2;
  if (cliente.comprasNoMes > 5) return 0.1;
  return 0.05;
}
```

#### ❌ Sem Early Return (aninhamento excessivo)

```tsx
function calcularDesconto(cliente: Cliente): number {
  let desconto = 0;
  if (cliente.ativo) {
    if (cliente.tipo === 'vip') {
      desconto = 0.2;
    } else {
      if (cliente.comprasNoMes > 5) {
        desconto = 0.1;
      } else {
        desconto = 0.05;
      }
    }
  }
  return desconto;
}
```

---

### 5. Tratamento de Erros

#### ✅ Tratamento Adequado

```tsx
// Services devem lançar erros tipados
class ClienteService {
  async buscarPorId(id: string): Promise<Cliente> {
    try {
      const response = await api.get(`/clientes/${id}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Cliente não encontrado');
      }
      throw new Error('Erro ao buscar cliente');
    }
  }
}

// Componentes devem tratar erros de forma amigável
function ClientePage() {
  const { data, error, isLoading } = useCliente(id);
  
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;
  return <ClienteDetails cliente={data} />;
}
```

---

### 6. Tipagem TypeScript

> [!IMPORTANT]
> **NUNCA** use `any`. Sempre defina tipos explícitos.

#### ✅ Tipagem Correta

```tsx
// Tipos definidos
interface Cliente {
  id: string;
  nome: string;
  cpf: string;
  email: string;
  ativo: boolean;
}

// Funções tipadas
function filtrarClientesAtivos(clientes: Cliente[]): Cliente[] {
  return clientes.filter(cliente => cliente.ativo);
}

// Props tipadas
interface ClienteCardProps {
  cliente: Cliente;
  onEdit: (id: string) => void;
}
```

#### ❌ Tipagem Ruim

```tsx
// ❌ NUNCA use any
function processar(data: any) { }
const resultado: any = buscarDados();

// ❌ Tipos implícitos quando poderiam ser explícitos
const [estado, setEstado] = useState(); // Qual o tipo?
```

---

### 7. Comentários

#### Quando Comentar

```tsx
// ✅ Comentar o "POR QUÊ", não o "O QUÊ"

// Máscara de CPF exige regex específica devido ao formato brasileiro XXX.XXX.XXX-XX
const CPF_REGEX = /(\d{3})(\d{3})(\d{3})(\d{2})/;

// API legada retorna datas em formato diferente, precisamos converter
const dataConvertida = converterDataLegada(response.data);
```

#### Quando NÃO Comentar

```tsx
// ❌ Comentários óbvios
// Incrementa o contador
contador++;

// Retorna o cliente
return cliente;

// Verifica se está ativo
if (cliente.ativo) { }
```

---

### 8. Organização de Imports

```tsx
// 1. React e bibliotecas externas
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Componentes UI (shadcn)
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 3. Componentes internos
import { ClienteCard } from './components/ClienteCard';

// 4. Hooks
import { useClientes } from '@/hooks/useClientes';

// 5. Services
import { clienteService } from '@/services/clienteService';

// 6. Types
import type { Cliente } from '@/types/cliente';

// 7. Utils/Lib
import { formatarCpf } from '@/lib/formatters';
```

---

## Checklist de Clean Code

Antes de fazer commit, verifique:

- [ ] Nomes são claros e revelam intenção?
- [ ] Funções têm no máximo 20 linhas?
- [ ] Cada função faz apenas uma coisa?
- [ ] Não há código duplicado (DRY)?
- [ ] Early returns estão sendo usados?
- [ ] Erros estão sendo tratados adequadamente?
- [ ] Não há uso de `any` no TypeScript?
- [ ] Imports estão organizados por grupo?
- [ ] Comentários explicam o "por quê", não o "o quê"?
