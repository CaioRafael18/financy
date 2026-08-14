import { Arg, Mutation, Query, Resolver, UseMiddleware } from 'type-graphql'
import { CreateTransactionInput, UpdateTransactionInput } from '@/dtos/input/transaction.input.ts'
import { GqlUser } from '@/graphql/decorators/user.docorator.ts'
import { IsAuth } from '@/middlewares/auth.middleware.ts'
import { TransactionModel } from '@/models/transaction.model.ts'
import type { UserModel } from '@/models/user.model.ts'
import { TransactionService } from '../services/transaction.service.ts'

@Resolver(() => TransactionModel)
@UseMiddleware(IsAuth)
export class TransactionResolver {
  private service = new TransactionService()

  @Mutation(() => TransactionModel)
  async createTransaction(
    @Arg('data', () => CreateTransactionInput) data: CreateTransactionInput,
    @GqlUser() user: UserModel,
  ): Promise<TransactionModel> {
    const transaction = await this.service.create(user.id, data)
    return transaction
  }

  @Mutation(() => TransactionModel)
  async updateTransaction(
    @Arg('data', () => UpdateTransactionInput) data: UpdateTransactionInput,
    @GqlUser() user: UserModel,
  ): Promise<TransactionModel> {
    const transaction = await this.service.update(user.id, data)
    return transaction
  }

  @Mutation(() => Boolean)
  async deleteTransaction(
    @Arg('id', () => String) id: string,
    @GqlUser() user: UserModel,
  ): Promise<boolean> {
    const transaction = await this.service.delete(user.id, id)
    return transaction
  }

  @Query(() => [TransactionModel])
  async transactions(@GqlUser() user: UserModel): Promise<TransactionModel[]> {
    console.log('chegou')
    const transactions = await this.service.list(user.id)
    return transactions
  }
}
