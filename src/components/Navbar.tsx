import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Search, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { adminService } from '../services/adminService';
import type { Product } from '../types';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Collection', path: '/collection' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user: contextUser } = useAuth();
  const { user: storeUser, isAuthenticated } = useAuthStore();
  const user = contextUser || storeUser;
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  // Load all products when component mounts
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await adminService.getProducts();
        setAllProducts(products);
      } catch (error) {
        console.error('Failed to load products for search:', error);
      }
    };
    loadProducts();
  }, []);

  // Search products when query changes
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const query = searchQuery.toLowerCase();
    
    const filtered = allProducts.filter(product => 
      product.title.toLowerCase().includes(query) ||
      product.description?.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
    
    setSearchResults(filtered);
    setIsSearching(false);
  }, [searchQuery, allProducts]);

  // Close search when clicking outside
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };

    if (searchOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [searchOpen]);

  const handleProductClick = (slug: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(`/product/${slug}`);
  };

  const handleSearchOpen = () => {
    setSearchOpen(true);
  };

  // Desktop Navigation
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm tracking-wider transition-colors duration-300 font-bold ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : 'text-black hover:text-gray-700'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="/img/loading.gif" 
              alt="Lucius Studios" 
              className="h-16 w-16 sm:h-20 sm:w-20 object-cover" 
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm tracking-wider transition-colors duration-300 font-bold ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : 'text-black hover:text-gray-700'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            {/* Search - Hidden on very small screens */}
            <button 
              onClick={handleSearchOpen}
              className="hidden sm:block text-black hover:text-gray-700 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative text-black hover:text-gray-700 transition-colors">
              <ShoppingBag size={20} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* Admin Settings - Only visible for admin users */}
            {isAuthenticated() && user?.role === 'admin' && (
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden sm:block text-black hover:text-red-500 transition-colors"
              >
                <Settings size={20} />
              </Link>
            )}

            {/* User/Login - Hidden on mobile, shown in menu */}
            {isAuthenticated() && user ? (
              <Link
                to="/dashboard"
                className="hidden sm:block text-black hover:text-gray-700 transition-colors"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:block text-sm tracking-wider text-black hover:text-gray-700 transition-colors font-bold"
              >
                LOGIN
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-black hover:text-gray-700 p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-4 py-3 text-sm tracking-wider font-bold transition-colors rounded-lg ${
                  location.pathname === link.path
                    ? 'bg-accent text-white'
                    : 'text-black hover:bg-gray-100'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
            
            {/* Divider */}
            <div className="border-t border-gray-200 my-2"></div>
            
            {/* User Section */}
            {isAuthenticated() && user ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-black hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={18} />
                  <span className="font-semibold">MY ACCOUNT</span>
                </Link>
                
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings size={18} />
                    <span className="font-semibold">ADMIN DASHBOARD</span>
                  </Link>
                )}
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-3 px-4 py-3 text-sm text-black hover:bg-gray-100 rounded-lg transition-colors font-bold"
                onClick={() => setIsOpen(false)}
              >
                <User size={18} />
                <span>LOGIN</span>
              </Link>
            )}
            
            {/* Search */}
            <button 
              onClick={() => {
                setIsOpen(false);
                handleSearchOpen();
              }}
              className="flex items-center gap-3 px-4 py-3 text-sm text-black hover:bg-gray-100 rounded-lg transition-colors w-full"
            >
              <Search size={18} />
              <span className="font-semibold">SEARCH</span>
            </button>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div 
            className="bg-white w-full max-w-2xl rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 text-base text-black placeholder-gray-400 outline-none"
                  autoFocus
                />
                <button 
                  onClick={() => setSearchOpen(false)}
                  className="text-gray-400 hover:text-black transition-colors"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto">
              {searchQuery.trim() === '' ? (
                <div className="p-8 text-center text-gray-500">
                  <Search size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">Start typing to search products...</p>
                </div>
              ) : isSearching ? (
                <div className="p-8 text-center text-gray-500">
                  <div className="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm">Searching...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="p-2">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleProductClick(product.slug)}
                      className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                    >
                      {product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-16 h-16 object-cover rounded bg-gray-100"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                          <ShoppingBag size={24} className="text-gray-400" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-black truncate">{product.title}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                        <p className="text-sm font-bold text-black">${product.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <ShoppingBag size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No products found for "{searchQuery}"</p>
                  <p className="text-xs mt-2">Try a different search term</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {searchResults.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-600 text-center">
                  Found {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
