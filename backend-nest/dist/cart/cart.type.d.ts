import { ProductType } from '../products/product.type';
export declare class CartItemType {
    _id: string;
    product: ProductType;
    quantity: number;
}
export declare class CartType {
    items: CartItemType[];
    total: number;
}
