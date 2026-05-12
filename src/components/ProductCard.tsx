import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes[0]);
  };

  return (
    <Link to={`/product/${product.slug}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-secondary aspect-[3/4] mb-4">
          <motion.img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            whileHover={{ scale: 1.05 }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          
          {/* Quick Actions */}
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex-1 bg-accent text-background py-3 text-sm font-semibold tracking-wider flex items-center justify-center gap-2"
            >
              <ShoppingCart size={16} />
              ADD TO CART
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-background text-text p-3"
            >
              <Heart size={16} />
            </motion.button>
          </div>

          {/* Stock Label */}
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute top-4 left-4 bg-accent text-background px-3 py-1 text-xs font-semibold tracking-wider">
              LOW STOCK
            </div>
          )}
          
          {product.stock === 0 && (
            <div className="absolute top-4 left-4 bg-red-600 text-background px-3 py-1 text-xs font-semibold tracking-wider">
              SOLD OUT
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="text-text font-semibold tracking-wide group-hover:text-accent transition-colors">
            {product.title}
          </h3>
          <p className="text-muted text-sm">{product.category}</p>
          <p className="text-text font-bold tracking-wider">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
