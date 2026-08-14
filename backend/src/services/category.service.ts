import type { CreateCategoryInput, UpdateCategoryInput } from '@/dtos/input/category.input.ts'
import { prismaClient } from '../../prisma/prisma.ts'

export class CategoryService {
  async create(userId: string, data: CreateCategoryInput) {
    const category = await prismaClient.category.create({
      data: {
        name: data.name,
        description: data.description,
        color: data.color,
        icon: data.icon,
        userId,
      },
    })
    return category
  }

  async update(userId: string, data: UpdateCategoryInput) {
    const found = await prismaClient.category.findUnique({ where: { id: data.id } })
    if (!found || found.userId !== userId)
      throw new Error('Categoria não encontrada ou não pertence ao usuário')

    const category = await prismaClient.category.update({
      where: { id: data.id },
      data: {
        name: data.name ?? found.name,
        description: data.description ?? found.description,
        color: data.color ?? found.color,
        icon: data.icon ?? found.icon,
      },
    })
    return category
  }

  async delete(userId: string, id: string) {
    const found = await prismaClient.category.findUnique({ where: { id } })
    if (!found || found.userId !== userId)
      throw new Error('Categoria não encontrada ou não pertence ao usuário')
    await prismaClient.category.delete({ where: { id } })
    return true
  }

  async list(userId: string) {
    return prismaClient.category.findMany({ where: { userId } })
  }
}
