import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import useCartStore from '../store/cartStore';
import { 
  ChevronRight, 
  Minus, 
  Plus, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${slug}`);
        setProduct(response.data.data);
        setSelectedVariant(response.data.data.variants[0]);
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (!product) return <div className="p-20 text-center font-bold">Product not found</div>;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-28 lg:pt-32">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/products" className="hover:text-primary-600">Products</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-slate-900 font-medium">{product.name}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 items-start">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[4/5] rounded-md overflow-hidden bg-slate-100 border border-slate-100"
            >
              <img
                src={product.primary_image?.image_path || 'https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=800&q=80'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-md bg-slate-50 border border-slate-100 overflow-hidden cursor-pointer hover:border-primary-300 transition-colors">
                  <img src="https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=200&q=80" alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 lg:mt-0 px-4">
            <div className="mb-6">
              <span className="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-bold rounded-md uppercase tracking-widest">
                {product.category?.name}
              </span>
              <h1 className="text-4xl font-black text-slate-900 mt-4 leading-tight">{product.name}</h1>
              <div className="flex items-center mt-4 space-x-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="text-sm text-slate-500">(128 customer reviews)</span>
              </div>
            </div>

            <div className="text-3xl font-black text-slate-900 mb-8">
              ${selectedVariant?.selling_price}
            </div>

            <div className="prose prose-slate mb-8">
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Variant Selector */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Select Options</h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-6 py-3 rounded-md border-2 transition-all font-bold text-sm ${
                      selectedVariant?.id === v.id
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    {v.volume || v.size || v.color || 'Standard'}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center bg-slate-50 rounded-md p-2 border border-slate-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-white rounded-md transition-all text-slate-600"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <span className="w-12 text-center text-lg font-black">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-white rounded-md transition-all text-slate-600"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <button 
                onClick={() => addItem(selectedVariant.id, quantity)}
                className="flex-1 btn btn-primary py-4 text-lg shadow-xl shadow-primary-100"
              >
                <ShoppingCart className="mr-2 h-6 w-6" />
                Add to Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-8">
              <div className="flex items-center space-x-3 text-slate-600">
                <Truck className="h-5 w-5 text-primary-600" />
                <span className="text-sm font-medium">Free express delivery</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-600">
                <ShieldCheck className="h-5 w-5 text-primary-600" />
                <span className="text-sm font-medium">Authenticity guaranteed</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-600">
                <RotateCcw className="h-5 w-5 text-primary-600" />
                <span className="text-sm font-medium">30-day easy returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
