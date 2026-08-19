import { CartService } from './cart.service';
import { CartType } from './cart.type';
import type { UserDocument } from '../users/user.schema';
export declare class CartResolver {
    private cartService;
    constructor(cartService: CartService);
    cart(user: UserDocument): Promise<CartType>;
    addToCart(user: UserDocument, productId: string, quantity: number): Promise<CartType>;
    updateCartItem(user: UserDocument, itemId: string, quantity: number): Promise<CartType>;
    removeFromCart(user: UserDocument, itemId: string): Promise<CartType>;
    clearCart(user: UserDocument): Promise<CartType>;
}
