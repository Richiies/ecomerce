import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResponse } from './auth-response.type';
import { RegisterInput, LoginInput } from './auth.input';
import { UserType } from '../users/user.type';
import { GqlAuthGuard } from '../common/gql-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import type { UserDocument } from '../users/user.schema';

@Resolver()
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation(() => AuthResponse)
  async register(@Args('input') input: RegisterInput): Promise<AuthResponse> {
    const { token, user } = await this.authService.register(input.name, input.email, input.password);
    return { token, user: user as unknown as UserType };
  }

  @Mutation(() => AuthResponse)
  async login(@Args('input') input: LoginInput): Promise<AuthResponse> {
    const { token, user } = await this.authService.login(input.email, input.password);
    return { token, user: user as unknown as UserType };
  }

  @Query(() => UserType)
  @UseGuards(GqlAuthGuard)
  me(@CurrentUser() user: UserDocument): UserType {
    return user as unknown as UserType;
  }
}
