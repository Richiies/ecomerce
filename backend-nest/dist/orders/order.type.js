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
exports.OrderType = exports.AddressType = exports.OrderItemType = void 0;
const graphql_1 = require("@nestjs/graphql");
const user_type_1 = require("../users/user.type");
let OrderItemType = class OrderItemType {
    _id;
    title;
    price;
    quantity;
    image;
};
exports.OrderItemType = OrderItemType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.ID),
    __metadata("design:type", String)
], OrderItemType.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], OrderItemType.prototype, "title", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], OrderItemType.prototype, "price", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], OrderItemType.prototype, "quantity", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], OrderItemType.prototype, "image", void 0);
exports.OrderItemType = OrderItemType = __decorate([
    (0, graphql_1.ObjectType)()
], OrderItemType);
let AddressType = class AddressType {
    street;
    city;
    state;
    zipCode;
    country;
};
exports.AddressType = AddressType;
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], AddressType.prototype, "street", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], AddressType.prototype, "city", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], AddressType.prototype, "state", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], AddressType.prototype, "zipCode", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], AddressType.prototype, "country", void 0);
exports.AddressType = AddressType = __decorate([
    (0, graphql_1.ObjectType)()
], AddressType);
let OrderType = class OrderType {
    _id;
    user;
    items;
    totalAmount;
    shippingAddress;
    paymentStatus;
    orderStatus;
    paymentIntentId;
    createdAt;
};
exports.OrderType = OrderType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.ID),
    __metadata("design:type", String)
], OrderType.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(() => user_type_1.UserType, { nullable: true }),
    __metadata("design:type", user_type_1.UserType)
], OrderType.prototype, "user", void 0);
__decorate([
    (0, graphql_1.Field)(() => [OrderItemType]),
    __metadata("design:type", Array)
], OrderType.prototype, "items", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], OrderType.prototype, "totalAmount", void 0);
__decorate([
    (0, graphql_1.Field)(() => AddressType),
    __metadata("design:type", AddressType)
], OrderType.prototype, "shippingAddress", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], OrderType.prototype, "paymentStatus", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], OrderType.prototype, "orderStatus", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], OrderType.prototype, "paymentIntentId", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", Date)
], OrderType.prototype, "createdAt", void 0);
exports.OrderType = OrderType = __decorate([
    (0, graphql_1.ObjectType)()
], OrderType);
//# sourceMappingURL=order.type.js.map