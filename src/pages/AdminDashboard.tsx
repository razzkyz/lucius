import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Package, Users, ShoppingCart, DollarSign, Plus, Edit, Trash2,
  X, Upload, Check, AlertCircle, Loader2
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { adminService } from '../services/adminService';
import type { Product } from '../types';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({ totalRevenue: 0, ordersCount: 0, productsCount: 0, usersCount: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    stock: 0,
    category: 'Tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  // Verify admin access
  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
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

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-widest cinematic-text mb-4">
              ADMIN DASHBOARD
            </h1>
            <p className="text-muted tracking-wider">
              Welcome, {user?.full_name || user?.email}
            </p>
          </div>
          <Link
            to="/"
            className="text-accent hover:text-text transition-colors tracking-wider font-semibold"
          >
            ← BACK TO SITE
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-secondary p-6 space-y-2 sticky top-20">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm tracking-wider transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-accent text-background'
                      : 'text-muted hover:text-text hover:bg-background/50'
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-secondary p-8 min-h-96">
              {loading ? (
                <div className="flex items-center justify-center h-96">
                  <Loader2 className="w-8 h-8 animate-spin text-accent" />
                </div>
              ) : (
                <>
                  {/* Overview Tab */}
                  {activeTab === 'overview' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-bold tracking-wider">OVERVIEW</h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                          whileHover={{ y: -5 }}
                          className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 p-6 space-y-2 hover:border-blue-500/40 transition-colors"
                        >
                          <p className="text-muted text-sm tracking-wider">Total Revenue</p>
                          <p className="text-3xl font-bold tracking-wider">${stats.totalRevenue.toFixed(2)}</p>
                          <p className="text-blue-400 text-sm">From paid orders</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -5 }}
                          className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 p-6 space-y-2 hover:border-green-500/40 transition-colors"
                        >
                          <p className="text-muted text-sm tracking-wider">Total Orders</p>
                          <p className="text-3xl font-bold tracking-wider">{stats.ordersCount}</p>
                          <p className="text-green-400 text-sm">All time</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -5 }}
                          className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 p-6 space-y-2 hover:border-purple-500/40 transition-colors"
                        >
                          <p className="text-muted text-sm tracking-wider">Total Products</p>
                          <p className="text-3xl font-bold tracking-wider">{stats.productsCount}</p>
                          <p className="text-purple-400 text-sm">In catalog</p>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -5 }}
                          className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 p-6 space-y-2 hover:border-orange-500/40 transition-colors"
                        >
                          <p className="text-muted text-sm tracking-wider">Total Users</p>
                          <p className="text-3xl font-bold tracking-wider">{stats.usersCount}</p>
                          <p className="text-orange-400 text-sm">Registered</p>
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
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold tracking-wider">PRODUCTS MANAGEMENT</h2>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleAddProduct}
                          className="flex items-center gap-2 bg-accent text-background px-6 py-3 text-sm font-semibold tracking-wider hover:bg-accent/90 transition-all duration-300"
                        >
                          <Plus size={18} />
                          ADD PRODUCT
                        </motion.button>
                      </div>
                      
                      <div className="space-y-4">
                        {products.length === 0 ? (
                          <div className="bg-background p-8 text-center text-muted">
                            No products yet. Create your first product!
                          </div>
                        ) : (
                          products.map((product, index) => (
                            <motion.div
                              key={product.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-background p-4 flex items-center justify-between hover:bg-background/80 transition-colors"
                            >
                              <div className="flex items-center gap-4 flex-1">
                                <div className="w-20 h-20 bg-secondary flex-shrink-0 overflow-hidden">
                                  {product.images[0] ? (
                                    <img
                                      src={product.images[0]}
                                      alt={product.title}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <Package size={24} className="text-muted" />
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="text-text font-semibold tracking-wider">
                                    {product.title}
                                  </p>
                                  <p className="text-muted text-sm">
                                    ${product.price.toFixed(2)} • Stock: {product.stock}
                                  </p>
                                  <div className="flex gap-2 mt-1">
                                    {product.images.map((img, i) => (
                                      <div key={i} className="w-6 h-6 bg-secondary/50 rounded" />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleEditProduct(product)}
                                  className="p-2 hover:text-accent transition-colors"
                                >
                                  <Edit size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="p-2 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={18} />
                                </motion.button>
                              </div>
                            </motion.div>
                          ))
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
                      <h2 className="text-2xl font-bold tracking-wider">ORDERS MANAGEMENT</h2>
                      
                      <div className="space-y-4">
                        {orders.length === 0 ? (
                          <div className="bg-background p-8 text-center text-muted">
                            No orders yet.
                          </div>
                        ) : (
                          orders.map((order: any, index: number) => (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-background p-4 space-y-3 hover:bg-background/80 transition-colors"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-text font-semibold tracking-wider">
                                    Order #{order.id.slice(0, 8).toUpperCase()}
                                  </p>
                                  <p className="text-muted text-sm">
                                    {new Date(order.created_at).toLocaleDateString()}
                                  </p>
                                  <p className="text-muted text-sm">
                                    {order.profiles?.full_name || 'Unknown'} • {order.profiles?.email}
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <span className={`px-3 py-1 text-xs font-semibold tracking-wider ${
                                    order.payment_status === 'paid'
                                      ? 'bg-green-500/20 text-green-400'
                                      : 'bg-yellow-500/20 text-yellow-400'
                                  }`}>
                                    {order.payment_status.toUpperCase()}
                                  </span>
                                  <span className={`px-3 py-1 text-xs font-semibold tracking-wider ${
                                    order.shipping_status === 'delivered'
                                      ? 'bg-green-500/20 text-green-400'
                                      : 'bg-blue-500/20 text-blue-400'
                                  }`}>
                                    {order.shipping_status.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <div className="flex justify-between items-center pt-3 border-t border-border">
                                <span className="text-muted">Total</span>
                                <span className="text-text font-bold tracking-wider">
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
                      <h2 className="text-2xl font-bold tracking-wider">USERS MANAGEMENT</h2>
                      
                      <div className="space-y-4">
                        {users.length === 0 ? (
                          <div className="bg-background p-8 text-center text-muted">
                            No users yet.
                          </div>
                        ) : (
                          users.map((userItem: any, index: number) => (
                            <motion.div
                              key={userItem.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-background p-4 flex items-center justify-between hover:bg-background/80 transition-colors"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/50 rounded-full flex items-center justify-center text-white font-bold">
                                  {(userItem.full_name || userItem.email)[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="text-text font-semibold tracking-wider">
                                    {userItem.full_name || 'User'}
                                  </p>
                                  <p className="text-muted text-sm">{userItem.email}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 text-xs font-semibold tracking-wider ${
                                userItem.role === 'admin'
                                  ? 'bg-red-500/20 text-red-400'
                                  : 'bg-blue-500/20 text-blue-400'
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
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-secondary max-w-2xl w-full max-h-96 overflow-y-auto p-8 space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-wider">
                {editingProduct ? 'EDIT PRODUCT' : 'ADD NEW PRODUCT'}
              </h2>
              <button
                onClick={() => setShowProductModal(false)}
                className="p-2 hover:bg-background transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold tracking-wider mb-2">
                  Product Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-background px-4 py-2 border border-border focus:border-accent outline-none transition-colors"
                  placeholder="e.g., Premium T-Shirt"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold tracking-wider mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-background px-4 py-2 border border-border focus:border-accent outline-none transition-colors h-20 resize-none"
                  placeholder="Product description..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold tracking-wider mb-2">
                    Price *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full bg-background px-4 py-2 border border-border focus:border-accent outline-none transition-colors"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold tracking-wider mb-2">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    className="w-full bg-background px-4 py-2 border border-border focus:border-accent outline-none transition-colors"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold tracking-wider mb-2">
                  Upload Images
                </label>
                <div className="border-2 border-dashed border-border p-6 text-center hover:border-accent transition-colors cursor-pointer">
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
                    <Upload size={24} className="text-muted" />
                    <p className="text-sm text-muted">Click to upload or drag & drop</p>
                    <p className="text-xs text-muted/50">{selectedFiles.length} files selected</p>
                  </label>
                </div>
              </div>

              {editingProduct?.images && editingProduct.images.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold tracking-wider mb-2">
                    Current Images
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {editingProduct.images.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={img}
                          alt={`Product ${idx}`}
                          className="w-full h-20 object-cover border border-border"
                        />
                        <button
                          onClick={() => handleDeleteImage(editingProduct, img)}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4 justify-end pt-4 border-t border-border">
              <button
                onClick={() => setShowProductModal(false)}
                className="px-6 py-2 border border-border hover:bg-background transition-colors tracking-wider font-semibold"
              >
                CANCEL
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveProduct}
                disabled={uploading}
                className="px-6 py-2 bg-accent text-background font-semibold tracking-wider hover:bg-accent/90 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                SAVE PRODUCT
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
