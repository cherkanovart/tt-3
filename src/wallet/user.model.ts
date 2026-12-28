import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Account } from './account.model.js';

@ObjectType()
export class User {
  @Field(() => Int)
  id!: number;

  @Field(() => String)
  name!: string;

  @Field(() => [Account])
  accounts!: Account[];
}
