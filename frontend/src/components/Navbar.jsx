import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, Heart, Phone, Mail, Globe, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';
import CartDrawer from './CartDrawer';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { toggleCart, items } = useCartStore();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  const [categories, setCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isHomePage) {
        setIsScrolled(window.scrollY > 50);
      } else {
        setIsScrolled(true);
      }
    };

    // Set initial state based on current page
    if (!isHomePage) {
      setIsScrolled(true);
    } else {
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll);

    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories');
        setCategories(response.data.data);
      } catch (error) {
        console.error('Failed to fetch categories', error);
      }
    };
    fetchCategories();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, isHomePage]);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'translate-y-0' : 'translate-y-0'}`}>
      {/* Top Bar - Hidden when scrolled for a cleaner look */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-slate-900/10 backdrop-blur-md text-slate-800 py-2 px-4 sm:px-6 lg:px-8 text-[11px] sm:text-xs font-medium border-b border-black/5"
          >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center space-x-6">
                <div className="flex items-center hover:text-primary-600 cursor-pointer transition-colors">
                  <Mail className="h-3 w-3 mr-2" />
                  support@lamanstore.com
                </div>
                <div className="hidden sm:flex items-center hover:text-primary-600 cursor-pointer transition-colors">
                  <Phone className="h-3 w-3 mr-2" />
                  +(62) 4567 890
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <span className="hover:text-primary-600 cursor-pointer transition-colors">Welcome to our store!</span>
                <div className="flex items-center hover:text-primary-600 cursor-pointer transition-colors border-l border-black/10 pl-6">
                  <Globe className="h-3 w-3 mr-2" />
                  English / USD
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={`transition-all duration-500 ${isScrolled ? 'bg-white shadow-lg py-1' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center space-x-3 group">
                <img src="/logo.png" alt="Laman Store" className="h-10 w-auto group-hover:scale-110 transition-transform" />
                <span className="text-2xl font-black tracking-tighter text-slate-900">
                  Laman<span className="text-primary-500 group-hover:text-primary-600 transition-colors">.</span>
                </span>
              </Link>
            </div>

            {/* Main Menu */}
            <div className="hidden lg:flex items-center space-x-10">
              <Link to="/" className="text-sm font-bold text-slate-700 hover:text-primary-600 uppercase tracking-wider transition-colors">Home</Link>
              <Link to="/products" className="text-sm font-bold text-slate-700 hover:text-primary-600 uppercase tracking-wider transition-colors">Shop</Link>
              
              {/* Categories Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsCategoryOpen(true)}
                onMouseLeave={() => setIsCategoryOpen(false)}
              >
                <button className="flex items-center text-sm font-bold text-slate-700 hover:text-primary-600 uppercase tracking-wider transition-colors">
                  Categories
                  <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isCategoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-0 w-64 bg-white border border-slate-100 shadow-2xl py-4 z-50 rounded-md"
                    >
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.slug}`}
                          className="block px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-primary-600 transition-colors border-l-4 border-transparent hover:border-primary-500"
                        >
                          {cat.name}
                        </Link>
                      ))}
                      {categories.length === 0 && (
                        <p className="px-6 py-2 text-xs text-slate-400">Loading categories...</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/about" className="text-sm font-bold text-slate-700 hover:text-primary-600 uppercase tracking-wider transition-colors">About</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <div className={`hidden sm:flex items-center rounded-md px-4 py-2 mr-4 group focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all ${isScrolled ? 'bg-slate-50 border border-slate-100' : 'bg-white/40 backdrop-blur-md border border-white/20'}`}>
                <Search className="h-4 w-4 text-slate-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-transparent text-sm border-none focus:ring-0 placeholder-slate-400 w-48 font-medium"
                />
              </div>

              <div className="flex items-center space-x-1">
                <button className="p-2 text-slate-700 hover:text-primary-600 transition-colors relative">
                  <Heart className="h-6 w-6" />
                </button>
                
                <button 
                  onClick={toggleCart}
                  className="p-2 text-slate-700 hover:text-primary-600 transition-colors relative"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {items.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-primary-500 text-white text-[10px] flex items-center justify-center rounded-md font-bold border-2 border-white">
                      {items.length}
                    </span>
                  )}
                </button>

                <div className="h-6 w-px bg-slate-200 mx-2" />

                {isAuthenticated ? (
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 p-1 pl-2 pr-4 bg-slate-50 border border-slate-100 rounded-md hover:bg-slate-100 transition-colors">
                      <div className="h-8 w-8 bg-primary-500 text-white rounded-md flex items-center justify-center font-bold text-sm">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{user.name}</span>
                    </button>
                    <button onClick={logout} className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest px-2">Logout</button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-md text-sm font-bold transition-all active:scale-95 shadow-md ${isScrolled ? 'bg-slate-900 text-white hover:bg-primary-500' : 'bg-white text-slate-900 hover:bg-primary-500 hover:text-white'}`}
                  >
                    <User className="h-4 w-4" />
                    <span>Login</span>
                  </Link>
                )}
              </div>
              
              <button className="lg:hidden p-2 text-slate-700">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <CartDrawer />
    </div>
  );
};

export default Navbar;
