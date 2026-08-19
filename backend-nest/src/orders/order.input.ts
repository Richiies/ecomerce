import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsOptional } from 'class-validator';

@InputType()
export class AddressInput {
  @Field({ nullable: true }) @IsOptional() @IsString() street?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() city?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() state?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() zipCode?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() country?: string;
}

@InputType()
export class CreateOrderInput {
  @Field(() => AddressInput) shippingAddress: AddressInput;
  @Field({ nullable: true }) @IsOptional() @IsString() paymentIntentId?: string;
}
