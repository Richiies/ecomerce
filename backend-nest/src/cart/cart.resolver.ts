import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartType } from './cart.type';
import { GqlAuthGuard } from '../common/gql-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import type { UserDocument } from '../users/user.schema';

@Resolver()
@UseGuards(GqlAuthGuard)
export class CartResolver {
  constructor(private cartService: CartService) {}

  @Query(() => CartType)
  async cart(@CurrentUser() user: UserDocument): Promise<CartType> {
    return this.cartService.getCart(user._id.toString()) as unknown as CartType;
  }

  @Mutation(() => CartType)
  async addToCart(
    @CurrentUser() user: UserDocument,
    @Args('productId', { type: () => ID }) productId: string,
    @Args('quantity', { type: () => Int, defaultValue: 1 }) quantity: number,
  ): Promise<CartType> {
    return this.cartService.addToCart(user._id.toString(), productId, quantity) as unknown as CartType;
  }

  @Mutation(() => CartType)
  async updateCartItem(
    @CurrentUser() user: UserDocument,
    @Args('itemId', { type: () => ID }) itemId: string,
    @Args('quantity', { type: () => Int }) quantity: number,
  ): Promise<CartType> {
    return this.cartService.updateCartItem(user._id.toString(), itemId, quantity) as unknown as CartType;
  }

  @Mutation(() => CartType)
  async removeFromCart(
    @CurrentUser() user: UserDocument,
    @Args('itemId', { type: () => ID }) itemId: string,
  ): Promise<CartType> {
    return this.cartService.removeFromCart(user._id.toString(), itemId) as unknown as CartType;
  }

  @Mutation(() => CartType)
  async clearCart(@CurrentUser() user: UserDocument): Promise<CartType> {
    return this.cartService.clearCart(user._id.toString()) as unknown as CartType;
  }
}
