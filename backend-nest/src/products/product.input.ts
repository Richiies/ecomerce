import { InputType, Field, Float, Int } from '@nestjs/graphql';
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';

@InputType()
export class FilterProductsInput {
  @Field({ nullable: true }) @IsOptional() @IsString() search?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() category?: string;
  @Field(() => Float, { nullable: true }) @IsOptional() @IsNumber() minPrice?: number;
  @Field(() => Float, { nullable: true }) @IsOptional() @IsNumber() maxPrice?: number;
  @Field({ nullable: true }) @IsOptional() @IsString() sort?: string;
}

@InputType()
export class ProductInput {
  @Field() @IsString() title: string;
  @Field() @IsString() description: string;
  @Field(() => Float) @IsNumber() @Min(0) price: number;
  @Field() @IsString() category: string;
  @Field() @IsString() image: string;
  @Field(() => Int, { nullable: true }) @IsOptional() @IsNumber() @Min(0) stock?: number;
}
