import { Model } from 'mongoose';
import { OrderDocument } from './order.schema';
import { CartDocument } from '../cart/cart.schema';
import { CreateOrderInput } from './order.input';
export declare class OrdersService {
    private orderModel;
    private cartModel;
    constructor(orderModel: Model<OrderDocument>, cartModel: Model<CartDocument>);
    createOrder(userId: string, input: CreateOrderInput): Promise<OrderDocument>;
    getMyOrders(userId: string): Promise<OrderDocument[]>;
    getAllOrders(): Promise<OrderDocument[]>;
    updateOrderStatus(id: string, orderStatus: string): Promise<OrderDocument | null>;
}
