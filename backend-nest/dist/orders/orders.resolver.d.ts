import { OrdersService } from './orders.service';
import { OrderType } from './order.type';
import { CreateOrderInput } from './order.input';
import type { UserDocument } from '../users/user.schema';
export declare class OrdersResolver {
    private ordersService;
    constructor(ordersService: OrdersService);
    createOrder(user: UserDocument, input: CreateOrderInput): Promise<OrderType>;
    myOrders(user: UserDocument): Promise<OrderType[]>;
    allOrders(): Promise<OrderType[]>;
    updateOrderStatus(id: string, orderStatus: string): Promise<OrderType | null>;
}
