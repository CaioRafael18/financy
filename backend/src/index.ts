import 'reflect-metadata'
import 'dotenv/config'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import cors from 'cors'
import express from 'express'
import { buildSchema } from 'type-graphql'
import { env } from './env.ts'
import { buildContext } from './graphql/context/index.ts'
import { AuthResolver } from './resolvers/auth.resolver.ts'
import { CategoryResolver } from './resolvers/category.resolver.ts'
import { TransactionResolver } from './resolvers/transaction.resolver.ts'

async function bootstrap() {
  const app = express()

  app.use(
    cors({
      origin: 'http://localhost:5173',
      credentials: true,
    }),
  )

  const schema = await buildSchema({
    resolvers: [AuthResolver, TransactionResolver, CategoryResolver],
    validate: false,
    emitSchemaFile: './schema.graphql',
  })

  const server = new ApolloServer({
    schema,
  })

  await server.start()

  app.use(
    '/graphql',
    express.json(),
    expressMiddleware(server, {
      context: buildContext,
    }),
  )

  app.listen(
    {
      port: env.PORT,
    },
    () => {
      console.log(`Servidor iniciado na porta ${env.PORT}!`)
    },
  )
}

bootstrap()
