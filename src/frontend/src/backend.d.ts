import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlaceOrderRequest {
    customerName: string;
    email: string;
    specialInstructions?: string;
    deliveryLocation: string;
    sessionId: SessionId;
    phone: string;
}
export type AdminLoginResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type Timestamp = bigint;
export interface OrderItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    price: bigint;
}
export interface Cart {
    sessionId: SessionId;
    items: Array<CartItem>;
}
export type ProductId = bigint;
export type SessionId = string;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface Order {
    id: OrderId;
    customerName: string;
    deliveryEstimate: string;
    status: OrderStatus;
    createdAt: Timestamp;
    email: string;
    specialInstructions?: string;
    deliveryLocation: string;
    phone: string;
    items: Array<OrderItem>;
    orderNumber: string;
}
export interface Product {
    id: bigint;
    inStock: boolean;
    name: string;
    shortDescription: string;
    colorHex: string;
    fullDescription: string;
    price: bigint;
}
export type OrderId = bigint;
export enum OrderStatus {
    pending = "pending",
    delivered = "delivered",
    ready = "ready"
}
export interface backendInterface {
    addToCart(sessionId: SessionId, productId: ProductId, quantity: bigint): Promise<void>;
    adminListOrders(token: string, status: OrderStatus | null, orderNumber: string | null, customerName: string | null): Promise<Array<Order>>;
    adminLogin(username: string, password: string): Promise<AdminLoginResult>;
    adminUpdateOrderStatus(token: string, id: OrderId, newStatus: OrderStatus): Promise<boolean>;
    clearCart(sessionId: SessionId): Promise<void>;
    filterProducts(colorHex: string | null, minPrice: bigint | null, maxPrice: bigint | null): Promise<Array<Product>>;
    getCart(sessionId: SessionId): Promise<Cart>;
    getOrder(id: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    listProducts(): Promise<Array<Product>>;
    placeOrder(req: PlaceOrderRequest): Promise<Order>;
    removeFromCart(sessionId: SessionId, productId: ProductId): Promise<void>;
    searchProducts(keyword: string): Promise<Array<Product>>;
    updateCartItem(sessionId: SessionId, productId: ProductId, quantity: bigint): Promise<void>;
}
