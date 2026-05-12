import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ShoppingBag, Heart, MapPin, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'ORDERS', icon: ShoppingBag },
    { id: 'profile', label: 'PROFILE', icon: User },
    { id: 'wishlist', label: 'WISHLIST', icon: Heart },
    { id: 'addresses', label: 'ADDRESSES', icon: MapPin },
    { id: 'settings', label: 'SETTINGS', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-widest cinematic-text mb-4">
            MY ACCOUNT
          </h1>
          <p className="text-muted tracking-wider">
            Welcome back, {user?.full_name || user?.email}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-secondary p-6 space-y-2">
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
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm tracking-wider text-red-400 hover:text-red-300 hover:bg-background/50 transition-all duration-300"
              >
                <LogOut size={18} />
                LOGOUT
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-secondary p-8">
              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold tracking-wider mb-6">ORDER HISTORY</h2>
                  
                  <div className="space-y-4">
                    {[1, 2, 3].map((order) => (
                      <div key={order} className="border border-border p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-text font-semibold tracking-wider">
                              ORDER #{2024000 + order}
                            </p>
                            <p className="text-muted text-sm">
                              Placed on {new Date().toLocaleDateString()}
                            </p>
                          </div>
                          <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold tracking-wider">
                            DELIVERED
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center pt-4 border-t border-border">
                          <span className="text-muted">Total</span>
                          <span className="text-text font-bold tracking-wider">$599.00</span>
                        </div>
                        
                        <Link
                          to="#"
                          className="text-accent hover:text-text transition-colors text-sm tracking-wider"
                        >
                          VIEW ORDER DETAILS
                        </Link>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold tracking-wider mb-6">PROFILE INFORMATION</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm tracking-wider mb-2 text-muted">FULL NAME</label>
                      <input
                        type="text"
                        defaultValue={user?.full_name || ''}
                        className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm tracking-wider mb-2 text-muted">EMAIL</label>
                      <input
                        type="email"
                        defaultValue={user?.email || ''}
                        className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    
                    <button className="bg-accent text-background px-8 py-3 text-sm font-semibold tracking-wider hover:bg-accent/90 transition-all duration-300">
                      SAVE CHANGES
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold tracking-wider mb-6">WISHLIST</h2>
                  
                  <div className="text-center py-12">
                    <Heart size={48} className="mx-auto text-muted mb-4" />
                    <p className="text-muted tracking-wider">Your wishlist is empty</p>
                    <Link
                      to="/collection"
                      className="inline-block mt-4 text-accent hover:text-text transition-colors tracking-wider"
                    >
                      BROWSE COLLECTION
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold tracking-wider mb-6">SAVED ADDRESSES</h2>
                  
                  <div className="text-center py-12">
                    <MapPin size={48} className="mx-auto text-muted mb-4" />
                    <p className="text-muted tracking-wider">No saved addresses</p>
                    <button className="mt-4 bg-accent text-background px-8 py-3 text-sm font-semibold tracking-wider hover:bg-accent/90 transition-all duration-300">
                      ADD NEW ADDRESS
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold tracking-wider mb-6">ACCOUNT SETTINGS</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-border">
                      <div>
                        <p className="text-text font-semibold tracking-wider">Email Notifications</p>
                        <p className="text-muted text-sm">Receive updates about your orders</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent" />
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border border-border">
                      <div>
                        <p className="text-text font-semibold tracking-wider">Newsletter</p>
                        <p className="text-muted text-sm">Subscribe to our newsletter</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent" />
                      </label>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
