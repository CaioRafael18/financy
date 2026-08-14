import { Field, ID, InputType } from 'type-graphql'

@InputType()
export class CreateCategoryInput {
  @Field(() => String)
  name!: string

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => String)
  color!: string

  @Field(() => String)
  icon!: string
}

@InputType()
export class UpdateCategoryInput {
  @Field(() => ID)
  id!: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => String, { nullable: true })
  color?: string

  @Field(() => String, { nullable: true })
  icon?: string
}
