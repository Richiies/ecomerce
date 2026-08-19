import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import { FilterProductsInput, ProductInput } from './product.input';
import { SAMPLE_PRODUCTS } from './seed-data';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) {}

  async onModuleInit() {
    const count = await this.productModel.countDocuments();
    if (count === 0) {
      await this.productModel.insertMany(SAMPLE_PRODUCTS);
      console.log(`Seeded ${SAMPLE_PRODUCTS.length} products`);
    }
  }

  async findAll(filter: FilterProductsInput = {}): Promise<ProductDocument[]> {
    const query: Record<string, unknown> = {};
    if (filter.search) query.title = { $regex: filter.search, $options: 'i' };
    if (filter.category) query.category = filter.category;
    if (filter.minPrice !== undefined || filter.maxPrice !== undefined) {
      query.price = {};
      if (filter.minPrice !== undefined) (query.price as Record<string, number>).$gte = filter.minPrice;
      if (filter.maxPrice !== undefined) (query.price as Record<string, number>).$lte = filter.maxPrice;
    }
    let queryBuilder = this.productModel.find(query);
    if (filter.sort === 'price_asc') queryBuilder = queryBuilder.sort({ price: 1 });
    else if (filter.sort === 'price_desc') queryBuilder = queryBuilder.sort({ price: -1 });
    else queryBuilder = queryBuilder.sort({ createdAt: -1 });
    return queryBuilder.exec();
  }

  async findById(id: string): Promise<ProductDocument | null> {
    return this.productModel.findById(id).exec();
  }

  async getCategories(): Promise<string[]> {
    return this.productModel.distinct('category').exec();
  }

  async create(input: ProductInput): Promise<ProductDocument> {
    return this.productModel.create(input);
  }

  async update(id: string, input: Partial<ProductInput>): Promise<ProductDocument | null> {
    return this.productModel.findByIdAndUpdate(id, input, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.productModel.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
