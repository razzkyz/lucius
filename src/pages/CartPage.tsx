import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();

  const handleQuantityChange = (productId: string, size: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(productId, size);
    } else {
      updateQuantity(productId, size, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-600 mb-6" />
          <h1 className="text-4xl font-bold tracking-widest mb-4 text-black">
            YOUR CART IS EMPTY
          </h1>
          <p className="text-gray-600 mb-8 tracking-wider">
            Start shopping to add items to your cart
          </p>
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300"
          >
            BROWSE COLLECTION
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-widest mb-12 text-black">
          SHOPPING CART
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-100 p-6 space-y-4"
                >
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div className="w-32 h-40 bg-gray-100 flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-2">
                      <div>
                        <h3 className="text-black font-semibold tracking-wide">
                          {item.product.title}
                        </h3>
                        <p className="text-gray-600 text-sm">{item.product.category}</p>
                        <p className="text-black text-sm">Size: {item.size}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() =>
                              handleQuantityChange(
                                item.product.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="w-8 h-8 border border-border flex items-center justify-center hover:border-accent transition-colors"
                          >
                            <Minus size={14} />
                          </motion.button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() =>
                              handleQuantityChange(
                                item.product.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="w-8 h-8 border border-border flex items-center justify-center hover:border-accent transition-colors"
                          >
                            <Plus size={14} />
                          </motion.button>
                        </div>

                        {/* Price */}
                        <p className="text-black font-bold tracking-wider">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="text-gray-600 hover:text-red-500 transition-colors text-sm flex items-center gap-2"
                      >
                        <Trash2 size={14} />
                        REMOVE
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-100 p-6 space-y-6 sticky top-24">
              <h2 className="text-xl font-bold tracking-wider text-black">ORDER SUMMARY</h2>

              <div className="space-y-3 border-b border-gray-300 pb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-black">${getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-black">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-black">${(getTotalPrice() * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <span className="text-lg font-bold tracking-wider text-black">TOTAL</span>
                <span className="text-lg font-bold tracking-wider text-black">
                  ${(getTotalPrice() * 1.1).toFixed(2)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-black text-white py-4 text-sm font-semibold tracking-wider text-center hover:bg-gray-800 transition-all duration-300"
              >
                PROCEED TO CHECKOUT
              </Link>

              <Link
                to="/collection"
                className="block w-full border border-gray-300 text-black py-4 text-sm font-semibold tracking-wider text-center hover:border-black hover:text-gray-700 transition-all duration-300"
              >
                CONTINUE SHOPPING
              </Link>

              <button
                onClick={clearCart}
                className="w-full text-gray-600 hover:text-red-500 transition-colors text-sm py-2"
              >
                CLEAR CART
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
