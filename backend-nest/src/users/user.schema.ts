import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true, match: /.+\@.+\..+/ }) email: string;
  @Prop({ required: true }) password: string;
  @Prop({ enum: ['customer', 'admin'], default: 'customer' }) role: string;
  @Prop() phone?: string;
  @Prop({
    type: {
      street: String, city: String, state: String, zipCode: String, country: String,
    },
  }) address?: {
    street?: string; city?: string; state?: string; zipCode?: string; country?: string;
  };
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password as string, 10);
});

UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password as string);
};
