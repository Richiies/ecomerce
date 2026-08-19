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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = __importDefault(require("stripe"));
const payment_type_1 = require("./payment.type");
const gql_auth_guard_1 = require("../common/gql-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
const cart_service_1 = require("../cart/cart.service");
let PaymentResolver = class PaymentResolver {
    config;
    cartService;
    stripe;
    constructor(config, cartService) {
        this.config = config;
        this.cartService = cartService;
        this.stripe = new stripe_1.default(config.get('STRIPE_SECRET_KEY') ?? '', {
            apiVersion: '2026-07-29.dahlia',
        });
    }
    async createPaymentIntent(user) {
        const cart = await this.cartService.getCart(user._id.toString());
        const amount = Math.round(cart.total * 100);
        const intent = await this.stripe.paymentIntents.create({
            amount,
            currency: 'usd',
            metadata: { userId: user._id.toString() },
        });
        return { clientSecret: intent.client_secret ?? '', amount: amount / 100 };
    }
};
exports.PaymentResolver = PaymentResolver;
__decorate([
    (0, graphql_1.Mutation)(() => payment_type_1.PaymentIntentResponse),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentResolver.prototype, "createPaymentIntent", null);
exports.PaymentResolver = PaymentResolver = __decorate([
    (0, graphql_1.Resolver)(),
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    __metadata("design:paramtypes", [config_1.ConfigService,
        cart_service_1.CartService])
], PaymentResolver);
//# sourceMappingURL=payment.resolver.js.map