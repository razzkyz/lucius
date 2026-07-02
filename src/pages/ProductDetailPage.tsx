import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  // Mock product - replace with Supabase data
  const mockProduct: Product = {
    id: '1',
    title: 'Desert Nomad Jacket',
    slug: slug || 'desert-nomad-jacket',
    description: 'Premium luxury jacket with desert-inspired design. Crafted from the finest materials, this jacket embodies the essence of Middle Eastern luxury with modern sophistication.',
    price: 599,
    stock: 15,
    category: 'Jacket',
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header Banner */}
      <motion.div
        className="bg-gradient-to-br from-gray-100 via-white to-gray-50 py-12 px-6 mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full text-sm tracking-widest font-bold mb-6"
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Sparkles size={16} />
              PREMIUM COLLECTION
              <Sparkles size={16} />
            </motion.div>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-black">
            {mockProduct.title}
          </h1>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden group">
              <motion.img
                key={selectedImage}
                src={mockProduct.images[selectedImage]}
                alt={mockProduct.title}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation */}
              <motion.button
                onClick={prevImage}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black text-white p-3 transition-colors"
              >
                <ChevronLeft size={24} />
              </motion.button>
              <motion.button
                onClick={nextImage}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black text-white p-3 transition-colors"
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {mockProduct.images.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`aspect-square bg-gray-100 overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-black' : 'border-gray-300 hover:border-black'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${mockProduct.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-sm tracking-widest font-semibold text-gray-600">{mockProduct.category.toUpperCase()}</p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-widest">
                {mockProduct.title}
              </h1>
              <p className="text-4xl font-bold tracking-wider text-black">
                ${mockProduct.price.toLocaleString()}
              </p>
            </motion.div>

            {/* Description */}
            <motion.div variants={itemVariants} className="space-y-4 border-t border-b border-gray-200 py-8">
              <h2 className="text-sm font-bold tracking-widest">DESCRIPTION</h2>
              <p className="text-gray-600 leading-relaxed">{mockProduct.description}</p>
            </motion.div>

            {/* Size Selection */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest">SELECT SIZE</h2>
              <div className="flex flex-wrap gap-3">
                {mockProduct.sizes.map((size, index) => (
                  <motion.button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`px-6 py-3 border-2 font-bold tracking-wider transition-all ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 text-black hover:border-black'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Quantity */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest">QUANTITY</h2>
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-black transition-colors font-bold"
                >
                  −
                </motion.button>
                <span className="w-12 text-center text-lg font-bold">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.min(mockProduct.stock, quantity + 1))}
                  className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-black transition-colors font-bold"
                >
                  +
                </motion.button>
              </div>
              <p className="text-xs text-gray-600 tracking-wider">{mockProduct.stock} items available</p>
            </motion.div>

            {/* Actions */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={mockProduct.stock === 0}
                className={`flex-1 py-4 text-sm font-bold tracking-wider flex items-center justify-center gap-3 transition-all ${
                  mockProduct.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-900'
                }`}
              >
                <ShoppingCart size={18} />
                {mockProduct.stock === 0 ? 'SOLD OUT' : 'ADD TO CART'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-full sm:w-auto px-6 py-4 border-2 flex items-center justify-center gap-2 transition-all font-bold tracking-wider ${
                  isWishlisted
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 text-black hover:border-black'
                }`}
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'SAVED' : 'SAVE'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-6 py-4 border-2 border-gray-300 flex items-center justify-center hover:border-black transition-colors"
              >
                <Share2 size={18} />
              </motion.button>
            </motion.div>

            {/* Product Details */}
            <motion.div variants={itemVariants} className="border-t border-gray-200 pt-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm tracking-wider">CATEGORY</span>
                <span className="font-bold tracking-wider">{mockProduct.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm tracking-wider">STOCK STATUS</span>
                <span className={`font-bold tracking-wider ${mockProduct.stock > 5 ? 'text-green-600' : 'text-orange-600'}`}>
                  {mockProduct.stock > 5 ? 'IN STOCK' : 'LIMITED'}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-24 space-y-8 border-t border-gray-200 pt-16"
        >
          <motion.div variants={itemVariants} className="flex gap-12 border-b border-gray-200">
            <button className="pb-4 border-b-2 border-black text-black font-bold tracking-wider transition-colors">
              DESCRIPTION
            </button>
            <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-black font-bold tracking-wider transition-colors">
              SIZING GUIDE
            </button>
            <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-black font-bold tracking-wider transition-colors">
              MATERIALS
            </button>
            <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-black font-bold tracking-wider transition-colors">
              SHIPPING
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="py-8 space-y-6">
            <p className="text-gray-600 leading-relaxed max-w-3xl">
              Each piece in our collection is meticulously crafted using premium materials
              sourced from the finest suppliers around the world. Our commitment to quality
              ensures that every garment meets the highest standards of luxury fashion.
            </p>
            <p className="text-gray-600 leading-relaxed max-w-3xl">
              This jacket features a timeless silhouette with attention to every detail,
              making it a versatile addition to any luxury wardrobe. Perfect for both
              formal occasions and casual elegance.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
