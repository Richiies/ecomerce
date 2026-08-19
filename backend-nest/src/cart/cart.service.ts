import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Cart, CartDocument } from './cart.schema';

@Injectable()
export class CartService {
  constructor(@InjectModel(Cart.name) private cartModel: Model<CartDocument>) {}

  private calcTotal(items: Array<{ product: unknown; quantity: number }>): number {
    return items.reduce((sum, item) => {
      const p = item.product as { price?: number } | null;
      return sum + (p?.price ?? 0) * item.quantity;
    }, 0);
  }

  async getCart(userId: string) {
    const cart = await this.cartModel.findOne({ user: userId }).populate('items.product').lean();
    if (!cart) return { items: [], total: 0 };
    const total = this.calcTotal(cart.items as Array<{ product: unknown; quantity: number }>);
    return { items: cart.items, total };
  }

  async addToCart(userId: string, productId: string, quantity: number) {
    let cart = await this.cartModel.findOne({ user: userId });
    if (!cart) cart = new this.cartModel({ user: userId, items: [] });
    const idx = cart.items.findIndex((i) => i.product.toString() === productId);
    if (idx > -1) {
      cart.items[idx].quantity += quantity;
    } else {
      cart.items.push({ product: new Types.ObjectId(productId), quantity });
    }
    await cart.save();
    return this.getCart(userId);
  }

  async updateCartItem(userId: string, itemId: string, quantity: number) {
    const cart = await this.cartModel.findOne({ user: userId });
    if (!cart) throw new NotFoundException('Cart not found');
    const item = (cart.items as unknown as { id(id: string): { deleteOne(): void; quantity: number } | null }).id(itemId);
    if (!item) throw new NotFoundException('Item not found');
    if (quantity <= 0) item.deleteOne();
    else item.quantity = quantity;
    await cart.save();
    return this.getCart(userId);
  }

  async removeFromCart(userId: string, itemId: string) {
    const cart = await this.cartModel.findOne({ user: userId });
    if (!cart) throw new NotFoundException('Cart not found');
    const item = (cart.items as unknown as { id(id: string): { deleteOne(): void } | null }).id(itemId);
    if (!item) throw new NotFoundException('Item not found');
    item.deleteOne();
    await cart.save();
    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    await this.cartModel.findOneAndDelete({ user: userId });
    return { items: [], total: 0 };
  }
}
