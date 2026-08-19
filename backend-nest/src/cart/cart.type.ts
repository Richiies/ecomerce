import { ObjectType, Field, ID, Int, Float } from '@nestjs/graphql';
import { ProductType } from '../products/product.type';

@ObjectType()
export class CartItemType {
  @Field(() => ID) _id: string;
  @Field(() => ProductType) product: ProductType;
  @Field(() => Int) quantity: number;
}

@ObjectType()
export class CartType {
  @Field(() => [CartItemType]) items: CartItemType[];
  @Field(() => Float) total: number;
}
