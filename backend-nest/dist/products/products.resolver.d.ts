import { ProductsService } from './products.service';
import { ProductType } from './product.type';
import { FilterProductsInput, ProductInput } from './product.input';
export declare class ProductsResolver {
    private productsService;
    constructor(productsService: ProductsService);
    products(filter?: FilterProductsInput): Promise<ProductType[]>;
    product(id: string): Promise<ProductType | null>;
    categories(): Promise<string[]>;
    createProduct(input: ProductInput): Promise<ProductType>;
    updateProduct(id: string, input: ProductInput): Promise<ProductType | null>;
    deleteProduct(id: string): Promise<boolean>;
}
