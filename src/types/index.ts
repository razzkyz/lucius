export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  sizes: string[];
  featured: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  total_price: number;
  payment_status: 'pending' | 'paid' | 'failed';
  shipping_status: 'pending' | 'processing' | 'shipped' | 'delivered';
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  size: string;
  price: number;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}
