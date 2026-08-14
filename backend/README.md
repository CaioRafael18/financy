# Financy Backend

API GraphQL para controle financeiro (usuários, categorias e transações), construída com TypeScript, Express, Apollo Server, TypeGraphQL e Prisma (SQLite).

## Tecnologias

- Node.js
- TypeScript
- Express 5
- Apollo Server (GraphQL)
- TypeGraphQL
- Prisma ORM
- SQLite
- Zod (validação de ambiente)
- JWT (autenticação)

## Funcionalidades

- Cadastro e login de usuário
- Emissão de token JWT
- CRUD de categorias por usuário
- CRUD de transações por usuário
- Isolamento de dados por usuário autenticado
- Persistência de cor e ícone em categorias (para uso no front)

## Estrutura do Projeto

```text
prisma/
  schema.prisma
  seed.ts
  migrations/
src/
  dtos/
  graphql/
  middlewares/
  models/
  resolvers/
  services/
  utils/
  env.ts
  index.ts
schema.graphql
```

## Pré-requisitos

- Node.js 20+
- pnpm

## Instalação

```bash
pnpm install
```

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3333
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua-chave-secreta"
```

## Banco de Dados (Prisma)

1. Gerar cliente Prisma:

```bash
pnpm generate
```

2. Criar/aplicar migrações:

```bash
pnpm migrate
```

3. Popular banco com dados iniciais:

```bash
pnpm seed
```

## Executando em Desenvolvimento

```bash
pnpm dev
```

Servidor disponível em:

- GraphQL: http://localhost:3333/graphql

## Scripts

- `pnpm dev`: inicia a API com hot reload
- `pnpm generate`: gera o Prisma Client
- `pnpm migrate`: cria/aplica migração Prisma
- `pnpm seed`: executa o seed

## Autenticação

As operações protegidas exigem header:

```http
Authorization: Bearer <token>
```

O token é retornado nas mutations `register` e `login`.

## Observações

- O schema GraphQL é gerado automaticamente em `schema.graphql`.
- O projeto usa autenticação por JWT em middleware GraphQL.
- Cada usuário acessa apenas suas próprias categorias e transações.
