import { ConfigService } from '@nestjs/config';
import { PaymentIntentResponse } from './payment.type';
import type { UserDocument } from '../users/user.schema';
import { CartService } from '../cart/cart.service';
export declare class PaymentResolver {
    private config;
    private cartService;
    private stripe;
    constructor(config: ConfigService, cartService: CartService);
    createPaymentIntent(user: UserDocument): Promise<PaymentIntentResponse>;
}
