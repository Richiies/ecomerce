import { ObjectType, Field, Float } from '@nestjs/graphql';

@ObjectType()
export class PaymentIntentResponse {
  @Field() clientSecret: string;
  @Field(() => Float) amount: number;
}
