import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class ProductType {
  @Field(() => ID) _id: string;
  @Field() title: string;
  @Field() description: string;
  @Field(() => Float) price: number;
  @Field() category: string;
  @Field() image: string;
  @Field(() => Int) stock: number;
}
