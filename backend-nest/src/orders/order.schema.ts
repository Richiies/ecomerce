import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema()
class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Product' }) product: Types.ObjectId;
  @Prop({ required: true }) title: string;
  @Prop({ required: true }) price: number;
  @Prop({ required: true }) quantity: number;
  @Prop() image: string;
}
const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true }) user: Types.ObjectId;
  @Prop({ type: [OrderItemSchema] }) items: OrderItem[];
  @Prop({ required: true }) totalAmount: number;
  @Prop({
    type: {
      street: String, city: String, state: String, zipCode: String, country: String,
    },
    required: true,
  }) shippingAddress: { street: string; city: string; state: string; zipCode: string; country: string };
  @Prop({ enum: ['pending', 'paid', 'failed'], default: 'pending' }) paymentStatus: string;
  @Prop() paymentIntentId?: string;
  @Prop({ enum: ['processing', 'shipped', 'delivered', 'cancelled'], default: 'processing' }) orderStatus: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
