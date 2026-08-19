import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';
import { UserType } from '../users/user.type';

@ObjectType()
export class OrderItemType {
  @Field(() => ID) _id: string;
  @Field() title: string;
  @Field(() => Float) price: number;
  @Field(() => Int) quantity: number;
  @Field({ nullable: true }) image?: string;
}

@ObjectType()
export class AddressType {
  @Field({ nullable: true }) street?: string;
  @Field({ nullable: true }) city?: string;
  @Field({ nullable: true }) state?: string;
  @Field({ nullable: true }) zipCode?: string;
  @Field({ nullable: true }) country?: string;
}

@ObjectType()
export class OrderType {
  @Field(() => ID) _id: string;
  @Field(() => UserType, { nullable: true }) user?: UserType;
  @Field(() => [OrderItemType]) items: OrderItemType[];
  @Field(() => Float) totalAmount: number;
  @Field(() => AddressType) shippingAddress: AddressType;
  @Field() paymentStatus: string;
  @Field() orderStatus: string;
  @Field({ nullable: true }) paymentIntentId?: string;
  @Field() createdAt: Date;
}
