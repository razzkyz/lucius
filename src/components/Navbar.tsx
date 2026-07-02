import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Search, Settings } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Collection', path: '/collection' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user: contextUser } = useAuth();
  const { user: storeUser, isAuthenticated } = useAuthStore();
  const user = contextUser || storeUser;
  const getTotalItems = useCartStore((state) => state.getTotalItems);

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="/img/loading.gif" 
              alt="Lucius Studios" 
              className="h-20 w-20 object-cover ml-4" 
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
          <div className="flex items-center space-x-6">
            <button className="text-black hover:text-gray-700 transition-colors">
              <Search size={20} />
            </button>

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
                className="text-black hover:text-red-500 transition-colors"
              >
                <Settings size={20} />
              </Link>
            )}

            {isAuthenticated() && user ? (
              <Link
                to="/dashboard"
                className="text-black hover:text-gray-700 transition-colors"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-sm tracking-wider text-black hover:text-gray-700 transition-colors font-bold"
              >
                LOGIN
              </Link>
            )}

           

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-black hover:text-gray-700"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block text-sm tracking-wider font-bold text-black hover:text-gray-700 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
