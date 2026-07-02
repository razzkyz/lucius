import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ShoppingBag, Heart, MapPin, Settings, LogOut, Sparkles, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const tabs = [
    { id: 'orders', label: 'ORDERS', icon: ShoppingBag },
    { id: 'profile', label: 'PROFILE', icon: User },
    { id: 'wishlist', label: 'WISHLIST', icon: Heart },
    { id: 'addresses', label: 'ADDRESSES', icon: MapPin },
    { id: 'settings', label: 'SETTINGS', icon: Settings },
  ];

  // Mock data
  const recentOrders = [
    { id: 1, orderNumber: '2024001', status: 'Delivered', date: 'May 10, 2026', items: 3, total: 599.00 },
    { id: 2, orderNumber: '2024002', status: 'Shipping', date: 'May 8, 2026', items: 1, total: 299.00 },
    { id: 3, orderNumber: '2024003', status: 'Processing', date: 'May 5, 2026', items: 2, total: 649.00 },
  ];

  const wishlistItems = [
    { id: 1, title: 'Desert Nomad Jacket', price: 599, image: '/placeholder1.jpg' },
    { id: 2, title: 'Oasis Silk Shirt', price: 299, image: '/placeholder2.jpg' },
    { id: 3, title: 'Golden Hour Watch', price: 899, image: '/placeholder4.jpg' },
  ];

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      console.log('Starting logout...');
      
      // Call logout from AuthContext (handles supabase signout + store clear)
      await logout();
      
      console.log('Logout completed, redirecting...');
      // Add delay to ensure state updates propagate
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Force navigate with replace
      navigate('/', { replace: true });
      
      // Extra fallback: reload page after navigation
      setTimeout(() => {
        window.location.href = '/';
      }, 500);
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, still redirect
      setIsLoggingOut(false);
      setTimeout(() => {
        window.location.href = '/';
      }, 500);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'Shipping':
        return 'bg-blue-100 text-blue-700';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, easing: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header with Gradient - Match CollectionPage style */}
      <motion.div
        className="bg-gradient-to-br from-gray-100 via-white to-gray-50 py-16 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-black">
            <Sparkles size={20} />
            <p className="text-sm tracking-widest font-semibold">MY ACCOUNT</p>
            <Sparkles size={20} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-widest text-black">
            ACCOUNT
          </h1>
          <p className="text-gray-600 tracking-wider text-lg">
            Welcome back, {user?.full_name || user?.email || 'User'}
          </p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tabs Navigation - Horizontal like CollectionPage */}
        <motion.div
          className="flex flex-wrap gap-2 mb-12 border-b border-gray-200 pb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-sm tracking-wider font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-black text-white shadow-lg'
                  : 'bg-white text-black border border-gray-300 hover:border-black'
              }`}
            >
              <div className="flex items-center gap-2">
                <tab.icon size={16} />
                {tab.label}
              </div>
            </motion.button>
          ))}
          
          <motion.button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className={`ml-auto px-6 py-3 text-sm tracking-wider font-semibold border transition-all duration-300 ${
              isLoggingOut 
                ? 'text-gray-400 border-gray-300 cursor-not-allowed bg-gray-50' 
                : 'text-red-500 border-red-300 hover:bg-red-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <LogOut size={16} />
              {isLoggingOut ? 'LOGGING OUT...' : 'LOGOUT'}
            </div>
          </motion.button>
        </motion.div>

        {/* Content Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-8"
        >
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {/* Recent Orders */}
                <div>
                  <h2 className="text-2xl font-bold tracking-wider mb-6 flex items-center gap-2">
                    <Package size={24} />
                    RECENT ORDERS
                  </h2>

                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <motion.div
                        key={order.id}
                        variants={itemVariants}
                        className="border border-gray-200 p-6 hover:border-black hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-lg font-bold tracking-wider text-black">
                              ORDER #{order.orderNumber}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {order.items} item{order.items > 1 ? 's' : ''} • {order.date}
                            </p>
                          </div>
                          <span className={`px-4 py-2 text-xs font-bold tracking-wider ${getStatusColor(order.status)}`}>
                            {order.status.toUpperCase()}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                          <span className="text-gray-600 tracking-wider">TOTAL</span>
                          <span className="text-xl font-bold tracking-wider text-black">${order.total.toFixed(2)}</span>
                        </div>

                        <div className="mt-4 flex gap-3">
                          <Link
                            to="#"
                            className="text-sm font-semibold tracking-wider text-black hover:text-gray-600 transition-colors underline"
                          >
                            VIEW DETAILS
                          </Link>
                          <Link
                            to="#"
                            className="text-sm font-semibold tracking-wider text-black hover:text-gray-600 transition-colors underline"
                          >
                            REORDER
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <Link
                    to="/collection"
                    className="inline-block mt-6 bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-all duration-300"
                  >
                    CONTINUE SHOPPING
                  </Link>
                </div>

                {/* Wishlist Preview */}
                <div>
                  <h2 className="text-2xl font-bold tracking-wider mb-6 flex items-center gap-2">
                    <Heart size={24} />
                    WISHLIST
                  </h2>

                  {wishlistItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {wishlistItems.map((item) => (
                        <motion.div
                          key={item.id}
                          variants={itemVariants}
                          className="border border-gray-200 overflow-hidden hover:border-black transition-all duration-300 group"
                        >
                          <div className="aspect-square bg-gray-100 overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="text-sm font-bold tracking-wider mb-2 line-clamp-2">{item.title}</h3>
                            <p className="text-lg font-bold tracking-wider text-black mb-3">${item.price}</p>
                            <Link
                              to="#"
                              className="block w-full bg-black text-white text-center py-2 text-xs font-bold tracking-wider hover:bg-gray-800 transition-all duration-300"
                            >
                              ADD TO CART
                            </Link>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 border border-gray-200">
                      <Heart size={48} className="mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 tracking-wider mb-4">Your wishlist is empty</p>
                      <Link
                        to="/collection"
                        className="inline-block bg-black text-white px-6 py-2 text-sm font-bold tracking-wider hover:bg-gray-800 transition-all duration-300"
                      >
                        EXPLORE COLLECTION
                      </Link>
                    </div>
                  )}
                </div>

                {/* Recommendations */}
                <div>
                  <h2 className="text-2xl font-bold tracking-wider mb-6">RECOMMENDED FOR YOU</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {wishlistItems.slice(0, 3).map((item, idx) => (
                      <motion.div
                        key={idx}
                        variants={itemVariants}
                        className="border border-gray-200 overflow-hidden hover:border-black transition-all duration-300 group"
                      >
                        <div className="aspect-square bg-gray-100 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-bold tracking-wider mb-2 line-clamp-2">{item.title}</h3>
                          <p className="text-lg font-bold tracking-wider text-black">${item.price}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold tracking-wider mb-6">PROFILE INFORMATION</h2>

                <div className="border border-gray-200 p-8 space-y-6">
                  <div>
                    <label className="block text-sm tracking-wider font-semibold mb-2 text-black">FULL NAME</label>
                    <input
                      type="text"
                      defaultValue={user?.full_name || ''}
                      className="w-full bg-white border border-gray-300 px-4 py-3 text-black focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm tracking-wider font-semibold mb-2 text-black">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      defaultValue={user?.email || ''}
                      disabled
                      className="w-full bg-gray-100 border border-gray-300 px-4 py-3 text-gray-600 focus:outline-none"
                    />
                  </div>

                  <button className="bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-all duration-300">
                    SAVE CHANGES
                  </button>
                </div>
              </motion.div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold tracking-wider mb-6">SAVED ADDRESSES</h2>

                <div className="text-center py-16 border border-gray-200">
                  <MapPin size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 tracking-wider mb-6">No saved addresses</p>
                  <button className="bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-all duration-300">
                    ADD NEW ADDRESS
                  </button>
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold tracking-wider mb-6">ACCOUNT SETTINGS</h2>

                <div className="border border-gray-200 space-y-0">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                      <p className="font-bold tracking-wider text-black">EMAIL NOTIFICATIONS</p>
                      <p className="text-gray-600 text-sm mt-1">Receive updates about your orders</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                      <p className="font-bold tracking-wider text-black">NEWSLETTER</p>
                      <p className="text-gray-600 text-sm mt-1">Subscribe to our newsletter for exclusive offers</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                      <p className="font-bold tracking-wider text-black">PUSH NOTIFICATIONS</p>
                      <p className="text-gray-600 text-sm mt-1">Receive push notifications on your device</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                      <p className="font-bold tracking-wider text-black">TWO-FACTOR AUTHENTICATION</p>
                      <p className="text-gray-600 text-sm mt-1">Add an extra layer of security</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <p className="font-bold tracking-wider text-black">MARKETING EMAILS</p>
                      <p className="text-gray-600 text-sm mt-1">Get notified about new collections and sales</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black" />
                    </label>
                  </div>
                </div>

                <div className="border border-gray-200 p-6 space-y-4">
                  <p className="font-bold tracking-wider text-black">DANGER ZONE</p>
                  <button className="w-full border border-red-500 text-red-500 px-6 py-3 text-sm font-bold tracking-wider hover:bg-red-50 transition-all duration-300">
                    RESET PASSWORD
                  </button>
                  <button className="w-full border border-red-500 text-red-500 px-6 py-3 text-sm font-bold tracking-wider hover:bg-red-50 transition-all duration-300">
                    DELETE ACCOUNT
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
    </div>
  );
}