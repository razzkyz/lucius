import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1 text-center">
            <div className="col-span-1 md:col-span-1 text-center">
              <img 
                src="/img/txt.png" 
                alt="Lucius Studios" 
                className="h-20 w-20 object-cover ml-4" 
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-black font-semibold tracking-wider mb-6">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/collection" className="text-gray-600 hover:text-black transition-colors text-sm">
                  Collection
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-black transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-black transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-black font-semibold tracking-wider mb-6">CUSTOMER SERVICE</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shipping" className="text-gray-600 hover:text-black transition-colors text-sm">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="text-gray-600 hover:text-black transition-colors text-sm">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 hover:text-black transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-black font-semibold tracking-wider mb-6">NEWSLETTER</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe for exclusive updates and early access.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border border-gray-300 px-4 py-2 text-sm text-black focus:outline-none focus:border-gray-500 transition-colors"
              />
              <button className="bg-black text-white px-6 py-2 text-sm font-semibold hover:bg-gray-800 transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-black font-semibold tracking-wider mb-6">SOCIAL LINKS</h3>
            <div className="flex items-center justify-center space-x-6 mt-12 pt-8 border-t border-gray-300">
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-black font-semibold tracking-wider mb-6">COPYRIGHT</h3>
            <div className="text-center mt-8">
              <p className="text-gray-600 text-xs tracking-wider">
                © 2026 LUCIUS STUDIOS. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
