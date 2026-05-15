import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';

const ProductCard = ({ product }) => {
  const { addItem } = useCartStore();
  
  // Safety check for variants
  const variants = product.variants || [];
  const primaryVariant = variants[0];
  const primaryImage = product.primary_image?.image_path || 'https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=400&q=80';

  const prices = variants.length > 0 ? variants.map(v => parseFloat(v.selling_price)) : [0];
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-md group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 mb-4">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <div className="absolute top-4 left-4 space-y-2">
          {primaryVariant?.moq > 1 && (
            <div className="bg-primary-500 text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">Wholesale</div>
          )}
        </div>
        <div className="absolute top-4 right-4 flex flex-col space-y-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
          <button className="p-2.5 bg-white rounded-md shadow-lg text-slate-400 hover:text-primary-500 transition-colors">
            <Heart className="h-4 w-4" />
          </button>
        </div>
        {primaryVariant && (
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(primaryVariant.id);
            }}
            className="absolute bottom-0 left-0 right-0 py-3.5 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-300"
          >
            Add to Cart
          </button>
        )}
      </div>
      
      <div className="text-center px-2">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
          {product.category?.name || 'Uncategorized'}
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mb-2 hover:text-primary-500 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex justify-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-3 w-3 ${i < 4 ? 'text-primary-500 fill-current' : 'text-slate-200'}`} />
          ))}
          <span className="text-[10px] text-slate-400 ml-1">(2)</span>
        </div>
        <p className="text-sm font-black text-slate-900">
          ${minPrice.toFixed(2)} {variants.length > 1 && minPrice !== maxPrice && `- $${maxPrice.toFixed(2)}`}
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
