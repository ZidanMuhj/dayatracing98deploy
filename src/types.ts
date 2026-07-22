export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  specifications: Record<string, string>;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  isOriginal?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId?: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  buyerAddress: string;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  items: OrderItem[];
  totalAmount: number;
  bank: string;
  vaNumber: string;
  paymentMethod?: string;
  status: OrderStatus;
  createdAt: string;
  paymentTimer: string; // ISO string
}

export type ActiveRoute = 
  | { name: 'home' }
  | { name: 'catalog' }
  | { name: 'product-detail'; productId: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'payment'; orderId: string }
  | { name: 'admin' }
  | { name: 'tracking'; orderId?: string };

export type UserRole = 'buyer' | 'admin';
