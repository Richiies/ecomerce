import { UserType } from '../users/user.type';
export declare class OrderItemType {
    _id: string;
    title: string;
    price: number;
    quantity: number;
    image?: string;
}
export declare class AddressType {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
}
export declare class OrderType {
    _id: string;
    user?: UserType;
    items: OrderItemType[];
    totalAmount: number;
    shippingAddress: AddressType;
    paymentStatus: string;
    orderStatus: string;
    paymentIntentId?: string;
    createdAt: Date;
}
