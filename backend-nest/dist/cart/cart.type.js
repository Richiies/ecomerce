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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartType = exports.CartItemType = void 0;
const graphql_1 = require("@nestjs/graphql");
const product_type_1 = require("../products/product.type");
let CartItemType = class CartItemType {
    _id;
    product;
    quantity;
};
exports.CartItemType = CartItemType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.ID),
    __metadata("design:type", String)
], CartItemType.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(() => product_type_1.ProductType),
    __metadata("design:type", product_type_1.ProductType)
], CartItemType.prototype, "product", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], CartItemType.prototype, "quantity", void 0);
exports.CartItemType = CartItemType = __decorate([
    (0, graphql_1.ObjectType)()
], CartItemType);
let CartType = class CartType {
    items;
    total;
};
exports.CartType = CartType;
__decorate([
    (0, graphql_1.Field)(() => [CartItemType]),
    __metadata("design:type", Array)
], CartType.prototype, "items", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], CartType.prototype, "total", void 0);
exports.CartType = CartType = __decorate([
    (0, graphql_1.ObjectType)()
], CartType);
//# sourceMappingURL=cart.type.js.map