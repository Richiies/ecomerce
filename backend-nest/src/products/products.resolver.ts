import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductType } from './product.type';
import { FilterProductsInput, ProductInput } from './product.input';
import { GqlAuthGuard } from '../common/gql-auth.guard';
import { AdminGuard } from '../common/admin.guard';

@Resolver()
export class ProductsResolver {
  constructor(private productsService: ProductsService) {}

  @Query(() => [ProductType])
  async products(@Args('filter', { nullable: true }) filter?: FilterProductsInput): Promise<ProductType[]> {
    return this.productsService.findAll(filter ?? {}) as unknown as ProductType[];
  }

  @Query(() => ProductType, { nullable: true })
  async product(@Args('id', { type: () => ID }) id: string): Promise<ProductType | null> {
    return this.productsService.findById(id) as unknown as ProductType | null;
  }

  @Query(() => [String])
  async categories(): Promise<string[]> {
    return this.productsService.getCategories();
  }

  @Mutation(() => ProductType)
  @UseGuards(GqlAuthGuard, AdminGuard)
  async createProduct(@Args('input') input: ProductInput): Promise<ProductType> {
    return this.productsService.create(input) as unknown as ProductType;
  }

  @Mutation(() => ProductType, { nullable: true })
  @UseGuards(GqlAuthGuard, AdminGuard)
  async updateProduct(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: ProductInput,
  ): Promise<ProductType | null> {
    return this.productsService.update(id, input) as unknown as ProductType | null;
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard, AdminGuard)
  async deleteProduct(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.productsService.delete(id);
  }
}
