import { Args, Query, Resolver } from '@nestjs/graphql';
import { User } from './user.model.js';
import { UserService } from './user.service.js';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly users: UserService) {}

  @Query(() => User, { nullable: true })
  user(
    @Args('name', { type: () => String }) name: string,
  ): Promise<User | null> {
    return this.users.findByName(name);
  }
}
