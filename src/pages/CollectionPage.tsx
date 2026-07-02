import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { adminService } from '../services/adminService';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [sortBy, setSortBy] = React.useState('newest');

  const categories = ['all', 'Tshirt', 'Dress', 'Jacket', 'Accessory'];

  // TanStack Query dengan konfigurasi yang lebih stabil
  const { data: products = [], isLoading: loading, error, isError, isFetching } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      console.log('🔄 Fetching products from Supabase...');
      try {
        const result = await adminService.getProducts();
        console.log('✅ Products fetched successfully:', result?.length || 0, 'products');
        console.log('📦 Products data:', result);
        return result || [];
      } catch (err) {
        console.error('❌ Error fetching products:', err);
        throw err;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 menit - data dianggap fresh
    gcTime: 1000 * 60 * 10, // 10 menit - keep in cache
    refetchOnWindowFocus: false, // Jangan refetch saat window focus
    refetchOnMount: false, // Jangan refetch saat component mount jika ada cache
    refetchOnReconnect: false, // Jangan refetch saat reconnect
    retry: 1, // Hanya retry 1x jika gagal
  });

  // Log state changes untuk debugging
  React.useEffect(() => {
    console.log('📊 Query State:', {
      loading,
      isFetching,
      isError,
      productsCount: products?.length || 0,
      error: error?.message || null
    });
  }, [loading, isFetching, isError, products, error]);

  React.useEffect(() => {
    if (isError && error) {
      console.error('❌ Error loading products:', error);
      toast.error(`Failed to load products: ${error.message}`);
    }
  }, [isError, error]);

  // Memoize filtered products
  const filteredProducts = useMemo(() => 
    products.filter((product) =>
      selectedCategory === 'all' ? true : product.category === selectedCategory
    ),
    [products, selectedCategory]
  );

  // Memoize sorted products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts].sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      } else if (sortBy === 'price-low') {
        return a.price - b.price;
      } else if (sortBy === 'price-high') {
        return b.price - a.price;
      }
      return 0;
    });
    return sorted;
  }, [filteredProducts, sortBy]);

  return (
    <div className="min-h-screen bg-white pt-16 sm:pt-20">
      {/* Header */}
      <motion.div
        className="bg-gradient-to-br from-gray-100 via-white to-gray-50 py-12 sm:py-16 px-4 sm:px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* NEW COLLECTION Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center"
          >
            <div className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-black text-white rounded-full text-xs sm:text-sm tracking-widest font-bold">
              NEW COLLECTION
            </div>
          </motion.div>

          <p className="text-xs sm:text-sm tracking-widest font-semibold text-accent">
            EXPLORE OUR LUXURY COLLECTION
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-widest mb-4 text-black">
            COLLECTION
          </h1>
          <p className="text-gray-600 tracking-wider text-sm sm:text-base md:text-lg">
            CURATED PIECES FOR THE MODERN LUXURY ENTHUSIAST
          </p>

          {/* Animated Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center pt-2 sm:pt-4"
          >
            <button className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-black text-white text-xs sm:text-sm font-bold tracking-widest overflow-hidden rounded-sm hover:scale-105 active:scale-95 transition-transform">
              <span className="relative z-10 flex items-center gap-2">
                EXPLORE NOW →
              </span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-6 py-2 text-xs sm:text-sm tracking-wider transition-all duration-300 font-semibold hover:scale-105 active:scale-95 ${
                  selectedCategory === category
                    ? 'bg-black text-white shadow-lg'
                    : 'border border-gray-300 text-gray-600 hover:border-black hover:text-black hover:bg-gray-50'
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex justify-center sm:justify-end">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto bg-white border border-gray-300 px-4 py-2 text-xs sm:text-sm text-black focus:outline-none focus:border-gray-500 hover:border-black transition-colors font-semibold"
            >
              <option value="newest">NEWEST</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 sm:py-24 space-y-4">
            <Loader2 className="w-8 h-8 animate-spin text-black" />
            <p className="text-gray-600 text-sm">Loading products...</p>
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-16 sm:py-24 space-y-4 px-4">
            <div className="text-red-500 text-center max-w-md">
              <p className="text-base sm:text-lg font-semibold mb-2">Failed to Load Products</p>
              <p className="text-xs sm:text-sm text-gray-600">{error?.message || 'Unknown error'}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors text-sm"
              >
                Reload Page
              </button>
            </div>
          </div>
        ) : sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-24 px-4">
            <p className="text-gray-600 text-base sm:text-lg tracking-wider">
              NO PRODUCTS FOUND
            </p>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              {products.length === 0 
                ? 'No products in database. Add products in Admin Dashboard.' 
                : 'Try adjusting your filters'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
