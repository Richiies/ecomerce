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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("./order.schema");
const cart_schema_1 = require("../cart/cart.schema");
let OrdersService = class OrdersService {
    orderModel;
    cartModel;
    constructor(orderModel, cartModel) {
        this.orderModel = orderModel;
        this.cartModel = cartModel;
    }
    async createOrder(userId, input) {
        const cart = await this.cartModel.findOne({ user: userId }).populate('items.product').lean();
        if (!cart || cart.items.length === 0)
            throw new common_1.BadRequestException('Cart is empty');
        const items = cart.items.map((item) => ({
            product: item.product._id,
            title: item.product.title,
            price: item.product.price,
            quantity: item.quantity,
            image: item.product.image,
        }));
        const totalAmount = items.reduce((s, i) => s + i.price * i.quantity, 0);
        const order = await this.orderModel.create({
            user: userId,
            items,
            totalAmount,
            shippingAddress: input.shippingAddress,
            paymentIntentId: input.paymentIntentId,
            paymentStatus: input.paymentIntentId ? 'paid' : 'pending',
        });
        await this.cartModel.findOneAndDelete({ user: userId });
        return order;
    }
    async getMyOrders(userId) {
        return this.orderModel.find({ user: userId }).sort({ createdAt: -1 }).exec();
    }
    async getAllOrders() {
        return this.orderModel.find().populate('user', 'name email').sort({ createdAt: -1 }).exec();
    }
    async updateOrderStatus(id, orderStatus) {
        return this.orderModel.findByIdAndUpdate(id, { orderStatus }, { new: true }).exec();
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], OrdersService);
//# sourceMappingURL=orders.service.js.map