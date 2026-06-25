/* ─── Shared Types ─── */

export type Role = 'user' | 'admin';

export interface Address {
  _id?: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  addresses: Address[];
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string[];
  category: string;
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: IProduct;
  quantity: number;
}

export interface IOrder {
  _id: string;
  user: IUser | string;
  items: OrderItem[];
  totalAmount: number;
  paymentIntentId?: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: IProduct | string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface IReview {
  _id: string;
  user: IUser | string;
  product: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface IWishlist {
  _id: string;
  user: string;
  products: IProduct[];
}

export interface ICart {
  _id: string;
  user: string;
  items: CartItem[];
}

/* ─── API Response Types ─── */

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pages: number;
}

/* ─── Auth Types ─── */

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordInput {
  email: string;
}

export interface ResetPasswordInput {
  password: string;
  confirmPassword: string;
  token: string;
}

/* ─── Filter Types ─── */

export interface ProductFilters {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  sort: string;
  page: number;
  limit: number;
}

/* ─── Analytics Types ─── */

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
  usersGrowth: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}
