import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { useAuth } from '../context/AuthContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    phone: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, integrate with DOKU payment here
    alert('Order placed successfully!');
    clearCart();
    navigate('/dashboard');
    setIsProcessing(false);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-widest cinematic-text mb-4">
            YOUR CART IS EMPTY
          </h1>
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 bg-accent text-background px-8 py-4 text-sm font-semibold tracking-wider hover:bg-accent/90 transition-all duration-300 mt-8"
          >
            BROWSE COLLECTION
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-widest cinematic-text mb-12">
          CHECKOUT
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-secondary p-6 space-y-6"
            >
              <h2 className="text-xl font-bold tracking-wider">CONTACT INFORMATION</h2>
              
              <div>
                <label className="block text-sm tracking-wider mb-2 text-muted">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 text-muted">PHONE</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                  placeholder="+1 234 567 8900"
                />
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-secondary p-6 space-y-6"
            >
              <h2 className="text-xl font-bold tracking-wider">SHIPPING ADDRESS</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm tracking-wider mb-2 text-muted">FIRST NAME</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm tracking-wider mb-2 text-muted">LAST NAME</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 text-muted">ADDRESS</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                  placeholder="123 Luxury Street"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm tracking-wider mb-2 text-muted">CITY</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                    placeholder="Dubai"
                  />
                </div>
                <div>
                  <label className="block text-sm tracking-wider mb-2 text-muted">COUNTRY</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                    placeholder="United Arab Emirates"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 text-muted">POSTAL CODE</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-accent transition-colors"
                  placeholder="12345"
                />
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-secondary p-6 space-y-6"
            >
              <h2 className="text-xl font-bold tracking-wider">PAYMENT METHOD</h2>
              
              <div className="space-y-4">
                <label className="flex items-center gap-4 p-4 border border-border cursor-pointer hover:border-accent transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="doku"
                    defaultChecked
                    className="w-5 h-5 accent-accent"
                  />
                  <div>
                    <p className="text-text font-semibold tracking-wider">DOKU PAYMENT</p>
                    <p className="text-muted text-sm">Secure payment gateway</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border border-border cursor-pointer hover:border-accent transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    className="w-5 h-5 accent-accent"
                  />
                  <div>
                    <p className="text-text font-semibold tracking-wider">CREDIT CARD</p>
                    <p className="text-muted text-sm">Visa, Mastercard, American Express</p>
                  </div>
                </label>
              </div>
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-secondary p-6 space-y-6 sticky top-24">
              <h2 className="text-xl font-bold tracking-wider">ORDER SUMMARY</h2>

              {/* Order Items */}
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-background flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-text text-sm font-semibold">{item.product.title}</h3>
                      <p className="text-muted text-xs">Size: {item.size} × {item.quantity}</p>
                      <p className="text-accent text-sm font-bold">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-border pt-6">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-text">${getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="text-text">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Tax</span>
                  <span className="text-text">${(getTotalPrice() * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-border">
                <span className="text-lg font-bold tracking-wider">TOTAL</span>
                <span className="text-lg font-bold tracking-wider text-accent">
                  ${(getTotalPrice() * 1.1).toFixed(2)}
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isProcessing}
                className={`w-full py-4 text-sm font-semibold tracking-wider transition-all duration-300 ${
                  isProcessing
                    ? 'bg-muted text-muted-foreground cursor-not-allowed'
                    : 'bg-accent text-background hover:bg-accent/90'
                }`}
              >
                {isProcessing ? 'PROCESSING...' : 'PLACE ORDER'}
              </motion.button>

              <p className="text-xs text-muted text-center">
                By placing this order, you agree to our Terms & Conditions
              </p>
            </div>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
