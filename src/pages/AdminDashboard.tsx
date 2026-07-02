import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Package, Users, ShoppingCart, DollarSign, Plus, Edit, Trash2,
  X, Upload, Check, Loader2, LogOut
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import type { Product } from '../types';
import { toast } from 'sonner';
import { getCacheBustedImageUrl } from '../utils/imageUtils';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({ totalRevenue: 0, ordersCount: 0, productsCount: 0, usersCount: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    stock: 0,
    category: 'Tshirt',
    featured: false,
    sizes: ['S', 'M', 'L', 'XL'],
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  // Verify admin access
  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
      return;
    }
    if (user?.role !== 'admin') {
      navigate('/', { replace: true });
      toast.error('Unauthorized access');
    }
  }, [user, navigate]);

  // Load data based on active tab
  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      if (activeTab === 'overview') {
        const statsData = await adminService.getStatistics();
        setStats(statsData);
      } else if (activeTab === 'products') {
        const productsData = await adminService.getProducts();
        setProducts(productsData);
      } else if (activeTab === 'orders') {
        const ordersData = await adminService.getOrders();
        setOrders(ordersData);
      } else if (activeTab === 'users') {
        const usersData = await adminService.getUsers();
        setUsers(usersData);
      }
    } catch (error) {
      toast.error('Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      description: '',
      price: 0,
      stock: 0,
      category: 'Tshirt',
      featured: false,
      sizes: ['S', 'M', 'L', 'XL'],
    });
    setSelectedFiles([]);
    setShowProductModal(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      featured: product.featured,
      sizes: product.sizes,
    });
    setSelectedFiles([]);
    setShowProductModal(true);
  };

  const handleSaveProduct = async () => {
    if (!formData.title || formData.price <= 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setUploading(true);
      let images = editingProduct?.images || [];

      // Upload new images
      if (selectedFiles.length > 0) {
        const uploadedUrls = await Promise.all(
          selectedFiles.map(file => 
            adminService.uploadProductImage(file, editingProduct?.id || 'new')
          )
        );
        images = [...images, ...uploadedUrls];
      }

      const productData = {
        ...formData,
        slug: formData.title.toLowerCase().replace(/\s+/g, '-'),
        images,
        featured: formData.featured || false,
      };

      if (editingProduct) {
        await adminService.updateProduct(editingProduct.id, productData);
        toast.success('Product updated successfully');
      } else {
        await adminService.createProduct({
          ...productData,
          created_at: new Date().toISOString(),
        } as any);
        toast.success('Product created successfully');
      }

      setShowProductModal(false);
      loadData();
    } catch (error) {
      toast.error('Failed to save product');
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await adminService.deleteProduct(id);
      toast.success('Product deleted successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to delete product');
      console.error(error);
    }
  };

  const handleDeleteImage = async (product: Product, imageUrl: string) => {
    try {
      const imagePath = imageUrl.split('/').pop();
      if (!imagePath) return;
      
      await adminService.deleteProductImage(`products/${imagePath}`);
      
      const updatedImages = product.images.filter(img => img !== imageUrl);
      await adminService.updateProduct(product.id, { images: updatedImages });
      
      toast.success('Image deleted successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to delete image');
      console.error(error);
    }
  };

  const tabs = [
    { id: 'overview', label: 'OVERVIEW', icon: DollarSign },
    { id: 'products', label: 'PRODUCTS', icon: Package },
    { id: 'orders', label: 'ORDERS', icon: ShoppingCart },
    { id: 'users', label: 'USERS', icon: Users },
  ];

  const handleLogoutClick = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
      toast.error('Failed to logout');
    }
  };

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header - Premium Admin Look */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col md:flex-row justify-between md:items-center gap-6 border-b border-gray-800/50 pb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
              <p className="text-red-500 text-xs tracking-widest font-bold uppercase">Admin Mode</p>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-wider text-white mb-2 uppercase">
              Admin Dashboard
            </h1>
            <p className="text-gray-400 text-sm tracking-wider">
              Welcome, <span className="font-semibold text-white">{user?.full_name || user?.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-3 flex-col sm:flex-row">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 border border-gray-700/50 text-gray-300 hover:border-gray-500 hover:text-white transition-all duration-300 tracking-wider font-semibold text-sm text-center hover:bg-white/5"
            >
              Back to Site
            </Link>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogoutClick}
              disabled={isLoggingOut}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 tracking-wider font-semibold text-sm transition-all duration-300 ${
                isLoggingOut
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 hover:border-red-500/50'
              }`}
            >
              <LogOut size={18} />
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar - Premium Dark Theme */}
          <div className="lg:col-span-1">
            <div className="bg-black border border-gray-800/50 p-1 space-y-1 sticky top-32 backdrop-blur-sm">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm tracking-wider transition-all duration-300 uppercase ${
                    activeTab === tab.id
                      ? 'bg-red-500/15 text-red-400 border-l-2 border-red-500 pl-3'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                >
                  <tab.icon size={18} />
                  <span className="text-xs font-semibold">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-black border border-gray-800/50 p-6 sm:p-8 min-h-96 backdrop-blur-sm">
              {loading ? (
                <div className="flex items-center justify-center h-96">
                  <Loader2 className="w-8 h-8 animate-spin text-red-500" />
                </div>
              ) : (
                <>
                  {/* Overview Tab */}
                  {activeTab === 'overview' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-8"
                    >
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white uppercase mb-1">
                          Dashboard Overview
                        </h2>
                        <p className="text-gray-400 text-sm tracking-wider">
                          Real-time statistics and business metrics
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                          whileHover={{ y: -4, borderColor: 'rgb(59, 130, 246, 0.5)' }}
                          className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 p-6 space-y-3 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-xs tracking-widest font-bold uppercase">Total Revenue</p>
                            <DollarSign size={20} className="text-blue-400" />
                          </div>
                          <p className="text-3xl md:text-4xl font-bold tracking-wider text-white">
                            ${stats.totalRevenue.toFixed(2)}
                          </p>
                          <p className="text-blue-400 text-xs tracking-wider">From paid orders</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -4, borderColor: 'rgb(16, 185, 129, 0.5)' }}
                          className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 p-6 space-y-3 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-xs tracking-widest font-bold uppercase">Total Orders</p>
                            <ShoppingCart size={20} className="text-green-400" />
                          </div>
                          <p className="text-3xl md:text-4xl font-bold tracking-wider text-white">
                            {stats.ordersCount}
                          </p>
                          <p className="text-green-400 text-xs tracking-wider">All time</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -4, borderColor: 'rgb(168, 85, 247, 0.5)' }}
                          className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 p-6 space-y-3 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-xs tracking-widest font-bold uppercase">Total Products</p>
                            <Package size={20} className="text-purple-400" />
                          </div>
                          <p className="text-3xl md:text-4xl font-bold tracking-wider text-white">
                            {stats.productsCount}
                          </p>
                          <p className="text-purple-400 text-xs tracking-wider">In catalog</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -4, borderColor: 'rgb(249, 115, 22, 0.5)' }}
                          className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 p-6 space-y-3 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-xs tracking-widest font-bold uppercase">Total Users</p>
                            <Users size={20} className="text-orange-400" />
                          </div>
                          <p className="text-3xl md:text-4xl font-bold tracking-wider text-white">
                            {stats.usersCount}
                          </p>
                          <p className="text-orange-400 text-xs tracking-wider">Registered members</p>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}

                  {/* Products Tab */}
                  {activeTab === 'products' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                          <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white uppercase mb-1">
                            Products Management
                          </h2>
                          <p className="text-gray-400 text-sm tracking-wider">
                            Manage your product catalog and inventory
                          </p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleAddProduct}
                          className="flex items-center justify-center gap-2 bg-red-500/20 border border-red-500/50 text-red-400 px-6 py-3 text-sm font-semibold tracking-wider hover:bg-red-500/30 hover:border-red-500 transition-all duration-300 whitespace-nowrap uppercase"
                        >
                          <Plus size={18} />
                          Add Product
                        </motion.button>
                      </div>
                      
                      <div className="space-y-3">
                        {products.length === 0 ? (
                          <div className="bg-white/5 border border-gray-800/50 p-8 text-center rounded-sm">
                            <Package className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-400 tracking-wider">No products yet</p>
                            <p className="text-gray-500 text-sm mt-1">Create your first product to get started</p>
                          </div>
                        ) : (
                          products.map((product, index) => {
                            // Memoize image URL untuk setiap product
                            const imageUrl = product.images[0] ? getCacheBustedImageUrl(product.images[0]) : '';
                            
                            return (
                            <motion.div
                              key={product.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-white/5 border border-gray-800/50 p-4 flex items-center justify-between hover:border-gray-700/50 transition-all duration-300 group"
                            >
                              <div className="flex items-center gap-4 flex-1 min-w-0">
                                <div className="w-20 h-20 bg-black/50 border border-gray-800/50 flex-shrink-0 overflow-hidden relative">
                                  {imageUrl ? (
                                    <img
                                      src={imageUrl}
                                      alt={product.title}
                                      className="w-full h-full object-cover"
                                      loading="lazy"
                                      crossOrigin="anonymous"
                                      onError={(e) => {
                                        console.error('Failed to load image:', product.images[0]);
                                        e.currentTarget.style.display = 'none';
                                        const parent = e.currentTarget.parentElement;
                                        if (parent) {
                                          parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg></div>';
                                        }
                                      }}
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <Package size={24} className="text-gray-600" />
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-text font-semibold tracking-wider text-white truncate">
                                    {product.title}
                                  </p>
                                  <p className="text-gray-400 text-sm">
                                    ${product.price.toFixed(2)} • <span className="text-gray-500">Stock: {product.stock}</span>
                                  </p>
                                  <div className="flex gap-1 mt-2">
                                    {product.images.slice(0, 3).map((_, i) => (
                                      <div key={i} className="w-4 h-4 bg-gray-700/50 rounded-sm" />
                                    ))}
                                    {product.images.length > 3 && (
                                      <div className="text-xs text-gray-500">+{product.images.length - 3}</div>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleEditProduct(product)}
                                  className="p-2 hover:text-yellow-400 text-gray-400 transition-colors"
                                >
                                  <Edit size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="p-2 hover:text-red-500 text-gray-400 transition-colors"
                                >
                                  <Trash2 size={18} />
                                </motion.button>
                              </div>
                            </motion.div>
                          );
                          })
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Orders Tab */}
                  {activeTab === 'orders' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white uppercase mb-1">
                          Orders Management
                        </h2>
                        <p className="text-gray-400 text-sm tracking-wider">
                          Track all customer orders and shipping status
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        {orders.length === 0 ? (
                          <div className="bg-white/5 border border-gray-800/50 p-8 text-center rounded-sm">
                            <ShoppingCart className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-400 tracking-wider">No orders yet</p>
                            <p className="text-gray-500 text-sm mt-1">Orders will appear here when customers make purchases</p>
                          </div>
                        ) : (
                          orders.map((order: any, index: number) => (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-white/5 border border-gray-800/50 p-4 space-y-3 hover:border-gray-700/50 transition-all duration-300"
                            >
                              <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                                <div className="flex-1">
                                  <p className="text-text font-semibold tracking-wider text-white">
                                    Order <span className="text-red-400">#{order.id.slice(0, 8).toUpperCase()}</span>
                                  </p>
                                  <p className="text-gray-500 text-xs tracking-wider mt-1">
                                    {new Date(order.created_at).toLocaleDateString('en-US', {
                                      year: 'numeric',
                                      month: 'short',
                                      day: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                  </p>
                                  <p className="text-gray-400 text-sm mt-2">
                                    <span className="font-semibold">{order.profiles?.full_name || 'Unknown'}</span> • {order.profiles?.email}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className={`px-3 py-1 text-xs font-semibold tracking-wider rounded-sm ${
                                    order.payment_status === 'paid'
                                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                  }`}>
                                    {order.payment_status.toUpperCase()}
                                  </span>
                                  <span className={`px-3 py-1 text-xs font-semibold tracking-wider rounded-sm ${
                                    order.shipping_status === 'delivered'
                                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                  }`}>
                                    {order.shipping_status.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <div className="flex justify-between items-center pt-3 border-t border-gray-800/50">
                                <span className="text-gray-400 text-sm">Total Amount</span>
                                <span className="text-text font-bold tracking-wider text-white text-lg">
                                  ${order.total_price.toFixed(2)}
                                </span>
                              </div>
                            </motion.div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Users Tab */}
                  {activeTab === 'users' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white uppercase mb-1">
                          Users Management
                        </h2>
                        <p className="text-gray-400 text-sm tracking-wider">
                          Manage system users and their roles
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        {users.length === 0 ? (
                          <div className="bg-white/5 border border-gray-800/50 p-8 text-center rounded-sm">
                            <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-400 tracking-wider">No users yet</p>
                            <p className="text-gray-500 text-sm mt-1">Users will appear here when they register</p>
                          </div>
                        ) : (
                          users.map((userItem: any, index: number) => (
                            <motion.div
                              key={userItem.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-white/5 border border-gray-800/50 p-4 flex items-center justify-between hover:border-gray-700/50 transition-all duration-300 group"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-red-500/30 to-red-500/10 rounded-full flex items-center justify-center text-red-400 font-bold tracking-wider border border-red-500/30">
                                  {(userItem.full_name || userItem.email)[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="text-text font-semibold tracking-wider text-white">
                                    {userItem.full_name || 'User'}
                                  </p>
                                  <p className="text-gray-400 text-sm">{userItem.email}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 text-xs font-semibold tracking-wider rounded-sm ${
                                userItem.role === 'admin'
                                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                  : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                              }`}>
                                {userItem.role.toUpperCase()}
                              </span>
                            </motion.div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {showProductModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-black border border-gray-800/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
          >
            <div className="flex justify-between items-center pb-6 border-b border-gray-800/50">
              <h2 className="text-2xl font-bold tracking-wider text-white uppercase">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <motion.button
                whileHover={{ rotate: 90 }}
                onClick={() => setShowProductModal(false)}
                className="p-2 hover:bg-white/10 transition-colors rounded-sm"
              >
                <X size={24} className="text-gray-400" />
              </motion.button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                  Product Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-white/5 border border-gray-800/50 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500/50 focus:bg-white/10 outline-none transition-all"
                  placeholder="e.g., Premium T-Shirt"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white/5 border border-gray-800/50 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500/50 focus:bg-white/10 outline-none transition-all h-24 resize-none"
                  placeholder="Product description..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white/5 border border-gray-800/50 px-4 py-3 text-white focus:border-red-500/50 focus:bg-white/10 outline-none transition-all"
                  >
                    <option value="Tshirt">T-Shirt</option>
                    <option value="Dress">Dress</option>
                    <option value="Jacket">Jacket</option>
                    <option value="Accessory">Accessory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                    Price *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full bg-white/5 border border-gray-800/50 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500/50 focus:bg-white/10 outline-none transition-all"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    className="w-full bg-white/5 border border-gray-800/50 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500/50 focus:bg-white/10 outline-none transition-all"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 border border-gray-800/50 rounded-sm">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 accent-red-500"
                />
                <label htmlFor="featured" className="text-sm font-semibold tracking-wider text-white cursor-pointer">
                  Featured Product
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                  Upload Images
                </label>
                <div className="border-2 border-dashed border-gray-800/50 hover:border-red-500/50 p-6 text-center transition-all group cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center gap-2 cursor-pointer"
                  >
                    <Upload size={28} className="text-gray-600 group-hover:text-red-400 transition-colors" />
                    <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Click to upload or drag & drop</p>
                    <p className="text-xs text-gray-500">{selectedFiles.length} file(s) selected</p>
                  </label>
                </div>
              </div>

              {editingProduct?.images && editingProduct.images.length > 0 && (
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300 mb-2 uppercase">
                    Current Images ({editingProduct.images.length})
                  </label>
                  <div className="grid grid-cols-4 gap-3 max-h-40 overflow-y-auto p-3 bg-white/5 border border-gray-800/50">
                    {editingProduct.images.map((img, idx) => {
                      const modalImageUrl = getCacheBustedImageUrl(img);
                      return (
                      <motion.div
                        key={`${editingProduct.id}-img-${idx}`}
                        whileHover={{ scale: 1.05 }}
                        className="relative group cursor-pointer"
                      >
                        <img
                          src={modalImageUrl}
                          alt={`Product ${idx}`}
                          className="w-full aspect-square object-cover border border-gray-800/50 hover:border-red-500/50 transition-all"
                          loading="lazy"
                          crossOrigin="anonymous"
                          onError={(e) => {
                            console.error('Failed to load image:', img);
                            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23333" width="100" height="100"/%3E%3Ctext fill="%23666" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
                          }}
                        />
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDeleteImage(editingProduct, img)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <X size={14} />
                        </motion.button>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 justify-end pt-6 border-t border-gray-800/50">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowProductModal(false)}
                className="px-6 py-3 border border-gray-800/50 text-gray-300 hover:text-white hover:border-gray-700 transition-all tracking-wider font-semibold text-sm uppercase"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveProduct}
                disabled={uploading}
                className="px-6 py-3 bg-red-500/20 border border-red-500/50 text-red-400 font-semibold tracking-wider hover:bg-red-500/30 hover:border-red-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2 uppercase text-sm"
              >
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                Save Product
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
