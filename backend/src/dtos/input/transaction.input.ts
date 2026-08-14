import { TransactionType } from '@prisma/client'
import { Field, ID, InputType } from 'type-graphql'

@InputType()
export class CreateTransactionInput {
  @Field(() => String)
  title!: string

  @Field(() => String)
  amount!: string

  @Field(() => TransactionType)
  type!: TransactionType

  @Field(() => String)
  date!: string

  @Field(() => ID)
  categoryId!: string
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => ID)
  id!: string

  @Field(() => String, { nullable: true })
  title?: string

  @Field(() => String, { nullable: true })
  amount?: string

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType

  @Field(() => String, { nullable: true })
  date?: string

  @Field(() => ID, { nullable: true })
  categoryId?: string
}
