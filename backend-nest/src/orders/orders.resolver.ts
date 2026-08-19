import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrderType } from './order.type';
import { CreateOrderInput } from './order.input';
import { GqlAuthGuard } from '../common/gql-auth.guard';
import { AdminGuard } from '../common/admin.guard';
import { CurrentUser } from '../common/current-user.decorator';
import type { UserDocument } from '../users/user.schema';

@Resolver()
@UseGuards(GqlAuthGuard)
export class OrdersResolver {
  constructor(private ordersService: OrdersService) {}

  @Mutation(() => OrderType)
  async createOrder(
    @CurrentUser() user: UserDocument,
    @Args('input') input: CreateOrderInput,
  ): Promise<OrderType> {
    return this.ordersService.createOrder(user._id.toString(), input) as unknown as OrderType;
  }

  @Query(() => [OrderType])
  async myOrders(@CurrentUser() user: UserDocument): Promise<OrderType[]> {
    return this.ordersService.getMyOrders(user._id.toString()) as unknown as OrderType[];
  }

  @Query(() => [OrderType])
  @UseGuards(AdminGuard)
  async allOrders(): Promise<OrderType[]> {
    return this.ordersService.getAllOrders() as unknown as OrderType[];
  }

  @Mutation(() => OrderType, { nullable: true })
  @UseGuards(AdminGuard)
  async updateOrderStatus(
    @Args('id', { type: () => ID }) id: string,
    @Args('orderStatus') orderStatus: string,
  ): Promise<OrderType | null> {
    return this.ordersService.updateOrderStatus(id, orderStatus) as unknown as OrderType | null;
  }
}
