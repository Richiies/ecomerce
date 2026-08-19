"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const product_schema_1 = require("./product.schema");
const seed_data_1 = require("./seed-data");
let ProductsService = class ProductsService {
    productModel;
    constructor(productModel) {
        this.productModel = productModel;
    }
    async onModuleInit() {
        const count = await this.productModel.countDocuments();
        if (count === 0) {
            await this.productModel.insertMany(seed_data_1.SAMPLE_PRODUCTS);
            console.log(`Seeded ${seed_data_1.SAMPLE_PRODUCTS.length} products`);
        }
    }
    async findAll(filter = {}) {
        const query = {};
        if (filter.search)
            query.title = { $regex: filter.search, $options: 'i' };
        if (filter.category)
            query.category = filter.category;
        if (filter.minPrice !== undefined || filter.maxPrice !== undefined) {
            query.price = {};
            if (filter.minPrice !== undefined)
                query.price.$gte = filter.minPrice;
            if (filter.maxPrice !== undefined)
                query.price.$lte = filter.maxPrice;
        }
        let queryBuilder = this.productModel.find(query);
        if (filter.sort === 'price_asc')
            queryBuilder = queryBuilder.sort({ price: 1 });
        else if (filter.sort === 'price_desc')
            queryBuilder = queryBuilder.sort({ price: -1 });
        else
            queryBuilder = queryBuilder.sort({ createdAt: -1 });
        return queryBuilder.exec();
    }
    async findById(id) {
        return this.productModel.findById(id).exec();
    }
    async getCategories() {
        return this.productModel.distinct('category').exec();
    }
    async create(input) {
        return this.productModel.create(input);
    }
    async update(id, input) {
        return this.productModel.findByIdAndUpdate(id, input, { new: true }).exec();
    }
    async delete(id) {
        const result = await this.productModel.findByIdAndDelete(id).exec();
        return result !== null;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProductsService);
//# sourceMappingURL=products.service.js.map