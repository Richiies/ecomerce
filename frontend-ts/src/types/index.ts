export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface OrderItem {
  _id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  _id: string;
  user?: User;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Address;
  paymentStatus: string;
  orderStatus: string;
  paymentIntentId?: string;
  createdAt: string;
}

export interface AuthState {
  user: (User & { token: string }) | null;
  loading: boolean;
  error: string | null;
}
