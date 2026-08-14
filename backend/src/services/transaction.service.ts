import type { Prisma } from '@prisma/client'
import type {
  CreateTransactionInput,
  UpdateTransactionInput,
} from '@/dtos/input/transaction.input.ts'
import { prismaClient } from '../../prisma/prisma.ts'

type TransactionEntity = Prisma.TransactionGetPayload<{}>

function mapTransaction(transaction: TransactionEntity) {
  return {
    ...transaction,
    amount: transaction.amount.toString(),
  }
}

export class TransactionService {
  async create(userId: string, data: CreateTransactionInput) {
    const category = await prismaClient.category.findUnique({ where: { id: data.categoryId } })
    if (!category || category.userId !== userId)
      throw new Error('Categoria não encontrada ou não pertence ao usuário')

    const transaction = await prismaClient.transaction.create({
      data: {
        title: data.title,
        amount: data.amount,
        type: data.type,
        date: new Date(data.date),
        userId,
        categoryId: data.categoryId,
      },
    })
    return mapTransaction(transaction)
  }

  async update(userId: string, data: UpdateTransactionInput) {
    const found = await prismaClient.transaction.findUnique({ where: { id: data.id } })
    if (!found || found.userId !== userId)
      throw new Error('Transação não encontrada ou não pertence ao usuário')

    if (data.categoryId) {
      const category = await prismaClient.category.findUnique({ where: { id: data.categoryId } })
      if (!category || category.userId !== userId)
        throw new Error('Categoria não encontrada ou não pertence ao usuário')
    }

    const transaction = await prismaClient.transaction.update({
      where: { id: data.id },
      data: {
        title: data.title ?? found.title,
        amount: data.amount ?? found.amount,
        type: data.type ?? found.type,
        date: data.date ? new Date(data.date) : found.date,
        categoryId: data.categoryId ?? found.categoryId,
      },
    })
    return mapTransaction(transaction)
  }

  async delete(userId: string, id: string) {
    const found = await prismaClient.transaction.findUnique({ where: { id } })
    if (!found || found.userId !== userId)
      throw new Error('Transação não encontrada ou não pertence ao usuário')
    await prismaClient.transaction.delete({ where: { id } })
    return true
  }

  async list(userId: string) {
    const transactions = await prismaClient.transaction.findMany({ where: { userId } })
    return transactions.map(mapTransaction)
  }
}
