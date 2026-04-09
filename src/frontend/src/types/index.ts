export type {
  Product,
  ProductId,
  Cart,
  CartItem,
  OrderItem,
  Order,
  OrderId,
  OrderStatus,
  PlaceOrderRequest,
  AdminLoginResult,
  SessionId,
  Timestamp,
} from "../backend.d";

export interface CartContextState {
  sessionId: string;
  itemCount: number;
  cartItems: import("../backend.d").CartItem[];
  isLoading: boolean;
  addItem: (productId: bigint, quantity: bigint) => Promise<void>;
  updateItem: (productId: bigint, quantity: bigint) => Promise<void>;
  removeItem: (productId: bigint) => Promise<void>;
  clearCart: () => Promise<void>;
  refetch: () => void;
}

export interface CheckoutFormData {
  customerName: string;
  phone: string;
  email: string;
  deliveryLocation: string;
  specialInstructions?: string;
}
