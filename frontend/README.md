# Financy Frontend

Aplicacao web para gestao financeira pessoal, com autenticacao, dashboard de resumo, controle de transacoes e organizacao por categorias.

## Visao geral

O projeto consome uma API GraphQL e oferece os principais fluxos:

1. Cadastro e login de usuario.
2. Visualizacao de saldo, receitas e despesas no dashboard.
3. CRUD de transacoes.
4. CRUD de categorias com cor e icone persistidos no backend.
5. Perfil do usuario com edicao de nome e logout.

## Stack

1. React 19
2. TypeScript
3. Vite
4. Tailwind CSS 4
5. shadcn/ui + Radix UI
6. Apollo Client (GraphQL)
7. TanStack Query
8. Zustand (persistencia de autenticacao)
9. Sonner (toasts)

## Requisitos

1. Node.js 20+
2. pnpm 9+
3. Backend GraphQL rodando e acessivel

## Configuracao

1. Instale as dependencias:

```bash
pnpm install
```

2. Crie um arquivo .env na raiz do projeto com:

```bash
VITE_BACKEND_URL=SUA_API_URL
```

Observacao: VITE_BACKEND_URL deve ser uma URL valida.

## Scripts

```bash
pnpm dev        # ambiente de desenvolvimento
pnpm build      # build de producao
pnpm typecheck  # validacao de tipos
```

## Fluxo de autenticacao

1. O token e salvo no storage local via Zustand persist.
2. O Apollo Client injeta automaticamente Authorization: Bearer token nas requests.
3. Rotas privadas sao protegidas e redirecionam para login quando necessario.

## Rotas principais

1. /
2. /register
3. /transactions
4. /categories
5. /profile

## Estrutura resumida

```text
src/
	components/       # componentes de UI e dialogs
	layouts/          # layout principal da aplicacao
	lib/              # cliente Apollo, hooks de dados e GraphQL
	pages/            # telas principais
	routers/          # definicao de rotas
	stores/           # estado global (auth)
	types/            # tipagens de dominio
	utils/            # utilitarios (formatacao, aparencia de categoria)
```

## Convencoes atuais

1. Alias de importacao com @ para src.
2. Dados de categoria (color e icon) sao persistidos no backend e refletidos nas telas.
3. Feedbacks de acao para o usuario sao exibidos com toasts.
