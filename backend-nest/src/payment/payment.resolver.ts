import { Resolver, Mutation } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PaymentIntentResponse } from './payment.type';
import { GqlAuthGuard } from '../common/gql-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import type { UserDocument } from '../users/user.schema';
import { CartService } from '../cart/cart.service';

@Resolver()
@UseGuards(GqlAuthGuard)
export class PaymentResolver {
  private stripe: Stripe;

  constructor(
    private config: ConfigService,
    private cartService: CartService,
  ) {
    this.stripe = new Stripe(config.get<string>('STRIPE_SECRET_KEY') ?? '', {
      apiVersion: '2026-07-29.dahlia',
    });
  }

  @Mutation(() => PaymentIntentResponse)
  async createPaymentIntent(@CurrentUser() user: UserDocument): Promise<PaymentIntentResponse> {
    const cart = await this.cartService.getCart(user._id.toString());
    const amount = Math.round((cart as { total: number }).total * 100);

    const intent = await this.stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      metadata: { userId: user._id.toString() },
    });

    return { clientSecret: intent.client_secret ?? '', amount: amount / 100 };
  }
}
