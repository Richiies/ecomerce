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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const cart_schema_1 = require("./cart.schema");
let CartService = class CartService {
    cartModel;
    constructor(cartModel) {
        this.cartModel = cartModel;
    }
    calcTotal(items) {
        return items.reduce((sum, item) => {
            const p = item.product;
            return sum + (p?.price ?? 0) * item.quantity;
        }, 0);
    }
    async getCart(userId) {
        const cart = await this.cartModel.findOne({ user: userId }).populate('items.product').lean();
        if (!cart)
            return { items: [], total: 0 };
        const total = this.calcTotal(cart.items);
        return { items: cart.items, total };
    }
    async addToCart(userId, productId, quantity) {
        let cart = await this.cartModel.findOne({ user: userId });
        if (!cart)
            cart = new this.cartModel({ user: userId, items: [] });
        const idx = cart.items.findIndex((i) => i.product.toString() === productId);
        if (idx > -1) {
            cart.items[idx].quantity += quantity;
        }
        else {
            cart.items.push({ product: new mongoose_2.Types.ObjectId(productId), quantity });
        }
        await cart.save();
        return this.getCart(userId);
    }
    async updateCartItem(userId, itemId, quantity) {
        const cart = await this.cartModel.findOne({ user: userId });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        const item = cart.items.id(itemId);
        if (!item)
            throw new common_1.NotFoundException('Item not found');
        if (quantity <= 0)
            item.deleteOne();
        else
            item.quantity = quantity;
        await cart.save();
        return this.getCart(userId);
    }
    async removeFromCart(userId, itemId) {
        const cart = await this.cartModel.findOne({ user: userId });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        const item = cart.items.id(itemId);
        if (!item)
            throw new common_1.NotFoundException('Item not found');
        item.deleteOne();
        await cart.save();
        return this.getCart(userId);
    }
    async clearCart(userId) {
        await this.cartModel.findOneAndDelete({ user: userId });
        return { items: [], total: 0 };
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CartService);
//# sourceMappingURL=cart.service.js.map