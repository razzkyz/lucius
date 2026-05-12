import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  // Mock product - replace with Supabase data
  const mockProduct: Product = {
    id: '1',
    title: 'Desert Nomad Jacket',
    slug: slug || 'desert-nomad-jacket',
    description: 'Premium luxury jacket with desert-inspired design. Crafted from the finest materials, this jacket embodies the essence of Middle Eastern luxury with modern sophistication.',
    price: 599,
    stock: 15,
    category: 'clothing',
    images: ['/placeholder1.jpg', '/placeholder2.jpg', '/placeholder3.jpg', '/placeholder4.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
    created_at: new Date().toISOString(),
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addItem(mockProduct, selectedSize, quantity);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % mockProduct.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + mockProduct.images.length) % mockProduct.images.length);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
              <motion.img
                key={selectedImage}
                src={mockProduct.images[selectedImage]}
                alt={mockProduct.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {mockProduct.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-secondary overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-accent' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${mockProduct.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <p className="text-accent tracking-wider text-sm mb-2">{mockProduct.category.toUpperCase()}</p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-widest cinematic-text mb-4">
                {mockProduct.title}
              </h1>
              <p className="text-3xl font-bold tracking-wider">${mockProduct.price.toLocaleString()}</p>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold tracking-wider">DESCRIPTION</h2>
              <p className="text-muted leading-relaxed">{mockProduct.description}</p>
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold tracking-wider">SIZE</h2>
              <div className="flex flex-wrap gap-3">
                {mockProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border transition-all duration-300 ${
                      selectedSize === size
                        ? 'border-accent bg-accent text-background'
                        : 'border-border text-text hover:border-accent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold tracking-wider">QUANTITY</h2>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(mockProduct.stock, quantity + 1))}
                  className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={mockProduct.stock === 0}
                className={`flex-1 py-4 text-sm font-semibold tracking-wider flex items-center justify-center gap-3 transition-all duration-300 ${
                  mockProduct.stock === 0
                    ? 'bg-muted text-muted-foreground cursor-not-allowed'
                    : 'bg-accent text-background hover:bg-accent/90'
                }`}
              >
                <ShoppingCart size={18} />
                {mockProduct.stock === 0 ? 'SOLD OUT' : 'ADD TO CART'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-6 py-4 border border-border flex items-center justify-center hover:border-accent transition-colors"
              >
                <Heart size={18} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-6 py-4 border border-border flex items-center justify-center hover:border-accent transition-colors"
              >
                <Share2 size={18} />
              </motion.button>
            </div>

            {/* Product Details */}
            <div className="border-t border-border pt-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-muted">Category</span>
                <span className="text-text">{mockProduct.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Stock</span>
                <span className="text-text">{mockProduct.stock} available</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-24 space-y-8">
          <div className="border-b border-border">
            <div className="flex gap-8">
              <button className="pb-4 border-b-2 border-accent text-accent tracking-wider">
                DESCRIPTION
              </button>
              <button className="pb-4 border-b-2 border-transparent text-muted hover:text-text tracking-wider transition-colors">
                SIZING
              </button>
              <button className="pb-4 border-b-2 border-transparent text-muted hover:text-text tracking-wider transition-colors">
                MATERIALS
              </button>
              <button className="pb-4 border-b-2 border-transparent text-muted hover:text-text tracking-wider transition-colors">
                SHIPPING
              </button>
            </div>
          </div>

          <div className="py-8">
            <p className="text-muted leading-relaxed max-w-3xl">
              Each piece in our collection is meticulously crafted using premium materials
              sourced from the finest suppliers around the world. Our commitment to quality
              ensures that every garment meets the highest standards of luxury fashion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
