import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { ProductDocument } from './product.schema';
import { FilterProductsInput, ProductInput } from './product.input';
export declare class ProductsService implements OnModuleInit {
    private productModel;
    constructor(productModel: Model<ProductDocument>);
    onModuleInit(): Promise<void>;
    findAll(filter?: FilterProductsInput): Promise<ProductDocument[]>;
    findById(id: string): Promise<ProductDocument | null>;
    getCategories(): Promise<string[]>;
    create(input: ProductInput): Promise<ProductDocument>;
    update(id: string, input: Partial<ProductInput>): Promise<ProductDocument | null>;
    delete(id: string): Promise<boolean>;
}
