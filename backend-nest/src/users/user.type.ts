import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class UserType {
  @Field(() => ID) _id: string;
  @Field() name: string;
  @Field() email: string;
  @Field() role: string;
  @Field({ nullable: true }) phone?: string;
}
