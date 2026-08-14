import { TransactionType } from '@prisma/client'
import { Field, GraphQLISODateTime, ID, ObjectType, registerEnumType } from 'type-graphql'

registerEnumType(TransactionType, {
  name: 'TransactionType',
})

@ObjectType()
export class TransactionModel {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  title!: string

  @Field(() => String)
  amount!: string

  @Field(() => TransactionType)
  type!: TransactionType

  @Field(() => GraphQLISODateTime)
  date!: Date

  @Field(() => ID)
  userId!: string

  @Field(() => ID)
  categoryId!: string

  @Field(() => GraphQLISODateTime)
  createdAt!: Date

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date
}
