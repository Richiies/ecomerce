import { Model, Types } from 'mongoose';
import { CartDocument } from './cart.schema';
export declare class CartService {
    private cartModel;
    constructor(cartModel: Model<CartDocument>);
    private calcTotal;
    getCart(userId: string): Promise<{
        items: {
            product: Types.ObjectId;
            quantity: number;
        }[];
        total: number;
    }>;
    addToCart(userId: string, productId: string, quantity: number): Promise<{
        items: {
            product: Types.ObjectId;
            quantity: number;
        }[];
        total: number;
    }>;
    updateCartItem(userId: string, itemId: string, quantity: number): Promise<{
        items: {
            product: Types.ObjectId;
            quantity: number;
        }[];
        total: number;
    }>;
    removeFromCart(userId: string, itemId: string): Promise<{
        items: {
            product: Types.ObjectId;
            quantity: number;
        }[];
        total: number;
    }>;
    clearCart(userId: string): Promise<{
        items: never[];
        total: number;
    }>;
}
