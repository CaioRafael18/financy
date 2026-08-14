import { Arg, Mutation, Query, Resolver, UseMiddleware } from 'type-graphql'
import { CreateCategoryInput, UpdateCategoryInput } from '@/dtos/input/category.input.ts'
import { GqlUser } from '@/graphql/decorators/user.docorator.ts'
import { IsAuth } from '@/middlewares/auth.middleware.ts'
import { CategoryModel } from '@/models/category.model.ts'
import type { UserModel } from '@/models/user.model.ts'
import { CategoryService } from '../services/category.service.ts'

@Resolver(() => CategoryModel)
@UseMiddleware(IsAuth)
export class CategoryResolver {
  private service = new CategoryService()

  @Mutation(() => CategoryModel)
  async createCategory(
    @Arg('data', () => CreateCategoryInput) data: CreateCategoryInput,
    @GqlUser() user: UserModel,
  ): Promise<CategoryModel> {
    const category = await this.service.create(user.id, data)
    return category
  }

  @Mutation(() => CategoryModel)
  async updateCategory(
    @Arg('data', () => UpdateCategoryInput) data: UpdateCategoryInput,
    @GqlUser() user: UserModel,
  ): Promise<CategoryModel> {
    const category = await this.service.update(user.id, data)
    return category
  }

  @Mutation(() => Boolean)
  async deleteCategory(
    @Arg('id', () => String) id: string,
    @GqlUser() user: UserModel,
  ): Promise<boolean> {
    const category = await this.service.delete(user.id, id)
    return category
  }

  @Query(() => [CategoryModel])
  async categories(@GqlUser() user: UserModel): Promise<CategoryModel[]> {
    const categories = await this.service.list(user.id)
    return categories
  }
}
