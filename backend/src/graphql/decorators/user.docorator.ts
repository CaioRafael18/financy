import { createParameterDecorator, type ResolverData } from 'type-graphql'
import type { UserModel } from '@/models/user.model.ts'
import { prismaClient } from '../../../prisma/prisma.ts'
import type { GraphqlContext } from '../context/index.ts'

export const GqlUser = () => {
  return createParameterDecorator(
    async ({ context }: ResolverData<GraphqlContext>): Promise<UserModel | null> => {
      if (!context || !context.user) return null

      try {
        const user = await prismaClient.user.findUnique({
          where: {
            id: context.user,
          },
        })
        if (!user) throw new Error('Usuário não encontrado')
        return user
      } catch (error) {
        console.log('Error ao instanciar o gqluser')
      }
    },
  )
}
