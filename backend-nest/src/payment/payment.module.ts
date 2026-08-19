import { Module } from '@nestjs/common';
import { PaymentResolver } from './payment.resolver';
import { CartModule } from '../cart/cart.module';

@Module({
  imports: [CartModule],
  providers: [PaymentResolver],
})
export class PaymentModule {}
