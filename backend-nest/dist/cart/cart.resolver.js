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
exports.CartResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const cart_service_1 = require("./cart.service");
const cart_type_1 = require("./cart.type");
const gql_auth_guard_1 = require("../common/gql-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
let CartResolver = class CartResolver {
    cartService;
    constructor(cartService) {
        this.cartService = cartService;
    }
    async cart(user) {
        return this.cartService.getCart(user._id.toString());
    }
    async addToCart(user, productId, quantity) {
        return this.cartService.addToCart(user._id.toString(), productId, quantity);
    }
    async updateCartItem(user, itemId, quantity) {
        return this.cartService.updateCartItem(user._id.toString(), itemId, quantity);
    }
    async removeFromCart(user, itemId) {
        return this.cartService.removeFromCart(user._id.toString(), itemId);
    }
    async clearCart(user) {
        return this.cartService.clearCart(user._id.toString());
    }
};
exports.CartResolver = CartResolver;
__decorate([
    (0, graphql_1.Query)(() => cart_type_1.CartType),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartResolver.prototype, "cart", null);
__decorate([
    (0, graphql_1.Mutation)(() => cart_type_1.CartType),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('productId', { type: () => graphql_1.ID })),
    __param(2, (0, graphql_1.Args)('quantity', { type: () => graphql_1.Int, defaultValue: 1 })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Number]),
    __metadata("design:returntype", Promise)
], CartResolver.prototype, "addToCart", null);
__decorate([
    (0, graphql_1.Mutation)(() => cart_type_1.CartType),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('itemId', { type: () => graphql_1.ID })),
    __param(2, (0, graphql_1.Args)('quantity', { type: () => graphql_1.Int })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Number]),
    __metadata("design:returntype", Promise)
], CartResolver.prototype, "updateCartItem", null);
__decorate([
    (0, graphql_1.Mutation)(() => cart_type_1.CartType),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, graphql_1.Args)('itemId', { type: () => graphql_1.ID })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CartResolver.prototype, "removeFromCart", null);
__decorate([
    (0, graphql_1.Mutation)(() => cart_type_1.CartType),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartResolver.prototype, "clearCart", null);
exports.CartResolver = CartResolver = __decorate([
    (0, graphql_1.Resolver)(),
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    __metadata("design:paramtypes", [cart_service_1.CartService])
], CartResolver);
//# sourceMappingURL=cart.resolver.js.map