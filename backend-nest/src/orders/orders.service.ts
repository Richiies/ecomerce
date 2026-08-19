import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';
import { Cart, CartDocument } from '../cart/cart.schema';
import { CreateOrderInput } from './order.input';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
  ) {}

  async createOrder(userId: string, input: CreateOrderInput): Promise<OrderDocument> {
    const cart = await this.cartModel.findOne({ user: userId }).populate('items.product').lean();
    if (!cart || cart.items.length === 0) throw new BadRequestException('Cart is empty');

    const items = cart.items.map((item: any) => ({
      product: item.product._id,
      title: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.image,
    }));
    const totalAmount = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);

    const order = await this.orderModel.create({
      user: userId,
      items,
      totalAmount,
      shippingAddress: input.shippingAddress,
      paymentIntentId: input.paymentIntentId,
      paymentStatus: input.paymentIntentId ? 'paid' : 'pending',
    });
    await this.cartModel.findOneAndDelete({ user: userId });
    return order;
  }

  async getMyOrders(userId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ user: userId }).sort({ createdAt: -1 }).exec();
  }

  async getAllOrders(): Promise<OrderDocument[]> {
    return this.orderModel.find().populate('user', 'name email').sort({ createdAt: -1 }).exec();
  }

  async updateOrderStatus(id: string, orderStatus: string): Promise<OrderDocument | null> {
    return this.orderModel.findByIdAndUpdate(id, { orderStatus }, { new: true }).exec();
  }
}
