import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import { ArrowRight, Star, Shield, Truck, Play, ChevronRight, Instagram, Twitter, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/products');
        setFeaturedProducts(response.data.data.slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch featured products', error);
      }
    };
    fetchFeatured();
  }, []);
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[500px] lg:h-[600px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1920&q=80"
            alt="Men's Fashion"
          />
          <div className="absolute inset-0 bg-black/30 lg:bg-transparent lg:bg-gradient-to-r lg:from-white/90 lg:to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl text-center lg:text-left"
          >
            <span className="text-primary-600 font-black uppercase tracking-widest text-sm mb-4 block">Season Sale</span>
            <h1 className="text-5xl sm:text-7xl font-black text-slate-900 leading-[1.1] mb-6 drop-shadow-sm">
              MEN'S <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700">FASHION</span>
            </h1>
            <p className="text-xl text-slate-700 mb-10 font-medium bg-white/10 backdrop-blur-none inline-block px-1">Min. 35-70% Off</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-10 py-4 bg-primary-500 text-white font-black rounded-md hover:bg-primary-600 transition-all shadow-xl shadow-primary-200 uppercase tracking-widest text-sm">
                Shop Now
              </button>
              <button className="px-10 py-4 bg-white/80 backdrop-blur-sm border-2 border-slate-200 text-slate-900 font-black rounded-md hover:bg-white transition-all uppercase tracking-widest text-sm">
                Read More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Banner Grid Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[600px]">
          {/* Main Large Banner */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden group shadow-xl"
          >
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex flex-col justify-center p-12">
              <span className="text-primary-400 font-black uppercase tracking-widest text-xs mb-4">New Arrivals</span>
              <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4">Women's <br /> Style</h3>
              <p className="text-white/80 font-medium mb-8">Up to 70% Off</p>
              <button className="w-fit px-8 py-3 bg-white text-slate-900 font-black rounded-md hover:bg-primary-500 hover:text-white transition-all uppercase tracking-widest text-xs">
                Shop Now
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-rows-2 gap-8">
            {/* Top Right Mini Banners */}
            <div className="grid grid-cols-2 gap-8">
              <motion.div whileHover={{ scale: 1.02 }} className="relative rounded-3xl overflow-hidden group shadow-lg bg-slate-100">
                <img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                <div className="absolute top-4 left-4 bg-primary-500 text-white text-[10px] font-black px-2 py-1 rounded">25% OFF</div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-xl font-black mb-2">Handbag</h4>
                  <button className="text-[10px] font-black uppercase tracking-widest flex items-center border-b border-primary-500 pb-1">Shop Now <ChevronRight className="h-3 w-3 ml-1" /></button>
                </div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="relative rounded-3xl overflow-hidden group shadow-lg bg-slate-100">
                <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                <div className="absolute top-4 left-4 bg-primary-500 text-white text-[10px] font-black px-2 py-1 rounded">40% OFF</div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-xl font-black mb-2">Watch</h4>
                  <button className="text-[10px] font-black uppercase tracking-widest flex items-center border-b border-primary-500 pb-1">Shop Now <ChevronRight className="h-3 w-3 ml-1" /></button>
                </div>
              </motion.div>
            </div>

            {/* Bottom Right Banner */}
            <motion.div whileHover={{ scale: 1.02 }} className="relative rounded-none overflow-hidden group shadow-lg bg-slate-800">
              <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute inset-0 flex flex-col justify-center p-10">
                <span className="text-primary-400 font-black uppercase tracking-widest text-[10px] mb-2">Accessories</span>
                <h3 className="text-3xl font-black text-white mb-2">Backpack</h3>
                <p className="text-white/60 text-sm mb-6">Min. 40-80% Off</p>
                <button className="w-fit text-[10px] font-black uppercase tracking-widest flex items-center border-b-2 border-primary-500 pb-1 text-white">Shop Now {'>'}</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900">Shop by Category</h2>
              <p className="text-slate-500 mt-2">Find your perfect match from our curated collections.</p>
            </div>
            <button className="hidden md:flex items-center text-primary-600 font-bold hover:translate-x-2 transition-transform">
              View all categories <ChevronRight className="ml-1 h-5 w-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Perfume', image: 'https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=400&q=80', count: '12 Items' },
              { name: 'Shirts', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80', count: '24 Items' },
              { name: 'Pants', image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&w=400&q=80', count: '18 Items' },
              { name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80', count: '32 Items' },
            ].map((category) => (
              <motion.div
                key={category.name}
                whileHover={{ y: -10 }}
                className="group relative h-80 rounded-md overflow-hidden cursor-pointer"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-1">{category.count}</p>
                  <h3 className="text-2xl font-black">{category.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Featured Products</h2>
            <div className="flex justify-center space-x-8">
              {['New Arrival', 'Best Selling', 'Top Rated'].map((tab) => (
                <button 
                  key={tab} 
                  className={`text-sm font-black uppercase tracking-widest pb-2 border-b-2 transition-all ${
                    tab === 'New Arrival' ? 'border-primary-500 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Promo Banners */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div whileHover={{ y: -5 }} className="relative h-64 rounded-md overflow-hidden group shadow-lg">
            <img src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=80" className="absolute inset-0 w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-slate-100/40 backdrop-blur-[2px] flex flex-col justify-center p-12">
              <span className="text-primary-600 font-black uppercase tracking-widest text-[10px] mb-2">Weekend Sale</span>
              <h3 className="text-3xl font-black text-slate-900 mb-2">Men's Fashion</h3>
              <p className="text-slate-600 text-sm mb-6 font-bold">Flat 70% Off</p>
              <button className="w-fit text-[10px] font-black uppercase tracking-widest border-b-2 border-primary-500 pb-1 text-slate-900 hover:text-primary-600 transition-colors">Shop Now {'>'}</button>
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="relative h-64 rounded-md overflow-hidden group shadow-lg">
            <img src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=1000&q=80" className="absolute inset-0 w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-slate-100/40 backdrop-blur-[2px] flex flex-col justify-center p-12">
              <span className="text-primary-600 font-black uppercase tracking-widest text-[10px] mb-2">Fashion Style</span>
              <h3 className="text-3xl font-black text-slate-900 mb-2">Women's Wear</h3>
              <p className="text-slate-600 text-sm mb-6 font-bold">Min. 35-70% Off</p>
              <button className="w-fit text-[10px] font-black uppercase tracking-widest border-b-2 border-primary-500 pb-1 text-slate-900 hover:text-primary-600 transition-colors">Shop Now {'>'}</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-none overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80" alt="About Laman Store" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-12 -right-12 h-64 w-64 bg-primary-600 rounded-none -z-10 animate-pulse opacity-20" />
              <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 bg-white rounded-none shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-primary-600 fill-current" />
              </button>
            </div>
            <div className="mt-20 lg:mt-0">
              <p className="text-primary-600 font-black uppercase tracking-widest mb-4">Our Story</p>
              <h2 className="text-5xl font-black text-slate-900 leading-tight mb-8">
                Where Heritage Meets <span className="text-primary-600">Modern Soul</span>.
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Laman Store was born from a desire to redefine elegance in the modern era. Each piece in our collection is a testament to quality, craftsmanship, and timeless style. We believe that true luxury lies in the details.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-3xl font-black text-slate-900">10k+</h4>
                  <p className="text-slate-500 font-medium">Happy Customers</p>
                </div>
                <div>
                  <h4 className="text-3xl font-black text-slate-900">500+</h4>
                  <p className="text-slate-500 font-medium">Unique Designs</p>
                </div>
              </div>
              <button className="btn btn-primary px-10 py-4 text-lg rounded-md">
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-white/10 rounded-none flex items-center justify-center mb-8 hover:bg-primary-600 transition-colors">
                <Truck className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Express Shipping</h3>
              <p className="text-slate-400">Complimentary 2-day shipping on all orders over $150.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-white/10 rounded-none flex items-center justify-center mb-8 hover:bg-primary-600 transition-colors">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Secure Checkout</h3>
              <p className="text-slate-400">Industry-standard encryption for all your transactions.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-white/10 rounded-none flex items-center justify-center mb-8 hover:bg-primary-600 transition-colors">
                <Star className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
              <p className="text-slate-400">Hand-selected materials and rigorous quality control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-primary-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black text-white mb-4">Join the Inner Circle</h2>
            <p className="text-primary-100 text-lg mb-8">
              Subscribe to receive early access to new collections and exclusive offers.
            </p>
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-md bg-white/10 border border-white/20 text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-4 bg-white text-primary-600 font-black rounded-md hover:bg-primary-50 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <h2 className="text-2xl font-black text-primary-600 mb-6">Laman Store</h2>
              <p className="text-slate-500 mb-8 max-w-sm">
                Elevating your daily style with premium craftsmanship and modern design. 
                Your journey to elegance starts here.
              </p>
              <div className="flex space-x-6">
                <Twitter className="h-5 w-5 text-slate-400 hover:text-primary-600 cursor-pointer" />
                <Facebook className="h-5 w-5 text-slate-400 hover:text-primary-600 cursor-pointer" />
                <Instagram className="h-5 w-5 text-slate-400 hover:text-primary-600 cursor-pointer" />
              </div>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-6">Shop</h4>
              <ul className="space-y-4 text-slate-500">
                <li className="hover:text-primary-600 cursor-pointer">All Products</li>
                <li className="hover:text-primary-600 cursor-pointer">Perfumes</li>
                <li className="hover:text-primary-600 cursor-pointer">Apparel</li>
                <li className="hover:text-primary-600 cursor-pointer">New Arrivals</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500">
                <li className="hover:text-primary-600 cursor-pointer">About Us</li>
                <li className="hover:text-primary-600 cursor-pointer">Contact</li>
                <li className="hover:text-primary-600 cursor-pointer">Sustainability</li>
                <li className="hover:text-primary-600 cursor-pointer">Stores</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-slate-900 mb-6">Support</h4>
              <ul className="space-y-4 text-slate-500">
                <li className="hover:text-primary-600 cursor-pointer">Shipping</li>
                <li className="hover:text-primary-600 cursor-pointer">Returns</li>
                <li className="hover:text-primary-600 cursor-pointer">FAQ</li>
                <li className="hover:text-primary-600 cursor-pointer">Order Tracking</li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
            <p>© 2026 Laman Store. All rights reserved.</p>
            <div className="flex space-x-8">
              <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
