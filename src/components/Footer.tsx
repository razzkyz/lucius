import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Logo Section */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <img 
            src="/img/txt.png" 
            alt="Lucius Studios" 
            className="h-16 w-auto sm:h-20 object-contain" 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-black font-semibold tracking-wider mb-4 sm:mb-6 text-sm sm:text-base">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link 
                  to="/collection" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="text-center sm:text-left">
            <h3 className="text-black font-semibold tracking-wider mb-4 sm:mb-6 text-sm sm:text-base">
              CUSTOMER SERVICE
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link 
                  to="/shipping" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link 
                  to="/size-guide" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  Size Guide
                </Link>
              </li>
              <li>
                <Link 
                  to="/faq" 
                  className="text-gray-600 hover:text-black transition-colors text-sm block"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-center sm:text-left lg:col-span-2">
            <h3 className="text-black font-semibold tracking-wider mb-4 sm:mb-6 text-sm sm:text-base">
              NEWSLETTER
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm mb-4">
              Subscribe for exclusive updates and early access.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border border-gray-300 px-4 py-2 sm:py-3 text-sm text-black focus:outline-none focus:border-gray-500 transition-colors"
              />
              <button className="bg-black text-white px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="mt-8 sm:mt-12 pt-8 border-t border-gray-300">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Social Icons */}
            <div className="flex items-center space-x-6">
              <a 
                href="#" 
                className="text-gray-600 hover:text-black transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-black transition-colors"
                aria-label="Message"
              >
                <MessageCircle size={20} />
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-black transition-colors"
                aria-label="Share"
              >
                <Share2 size={20} />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-gray-600 text-xs tracking-wider text-center sm:text-right">
              © 2026 LUCIUS STUDIOS. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
