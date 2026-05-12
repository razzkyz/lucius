import { supabase } from '../lib/supabase';
import type { Product } from '../types';

export const adminService = {
  // Products Management
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data as Product[];
  },

  async getProductById(id: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);
    return data as Product;
  },

  async createProduct(product: Omit<Product, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Product;
  },

  async updateProduct(id: string, updates: Partial<Product>) {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Product;
  },

  async deleteProduct(id: string) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
  },

  // Image Upload to Supabase Storage
  async uploadProductImage(file: File, productId: string) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${productId}-${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(`products/${fileName}`, file);

    if (error) throw new Error(error.message);

    const { data: urlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(`products/${fileName}`);

    return urlData.publicUrl;
  },

  async deleteProductImage(imagePath: string) {
    const { error } = await supabase.storage
      .from('product-images')
      .remove([imagePath]);

    if (error) throw new Error(error.message);
  },

  // Orders Management
  async getOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        profiles(full_name, email),
        order_items(*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  },

  async updateOrderStatus(orderId: string, status: string, type: 'payment' | 'shipping') {
    const updateField = type === 'payment' ? 'payment_status' : 'shipping_status';
    
    const { data, error } = await supabase
      .from('orders')
      .update({ [updateField]: status })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  // Users Management
  async getUsers() {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  },

  async updateUserRole(userId: string, role: 'user' | 'admin') {
    const { data, error } = await supabase
      .from('profiles')
      .update({ role })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  // Statistics
  async getStatistics() {
    // Get total revenue
    const { data: ordersData } = await supabase
      .from('orders')
      .select('total_price')
      .eq('payment_status', 'paid');

    // Get total orders
    const { count: ordersCount } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true });

    // Get total products
    const { count: productsCount } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });

    // Get total users
    const { count: usersCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    const totalRevenue = ordersData?.reduce((sum, order) => sum + (order.total_price || 0), 0) || 0;

    return {
      totalRevenue,
      ordersCount: ordersCount || 0,
      productsCount: productsCount || 0,
      usersCount: usersCount || 0,
    };
  },
};
