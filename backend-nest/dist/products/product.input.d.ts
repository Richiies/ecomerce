export declare class FilterProductsInput {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
}
export declare class ProductInput {
    title: string;
    description: string;
    price: number;
    category: string;
    image: string;
    stock?: number;
}
