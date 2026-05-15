import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { useEffect } from 'react';

const CartDrawer = () => {
  const { isOpen, toggleCart, items, fetchCart, updateQuantity, removeItem, loading } = useCartStore();

  useEffect(() => {
    if (isOpen) fetchCart();
  }, [isOpen]);

  const subtotal = items.reduce((sum, item) => sum + (item.variant.selling_price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-50 text-primary-600 rounded-md">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Your Cart</h2>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-xs font-bold">
                  {items.length} items
                </span>
              </div>
              <button onClick={toggleCart} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="p-6 bg-slate-50 rounded-md mb-4">
                    <ShoppingBag className="h-12 w-12 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Cart is empty</h3>
                  <p className="text-slate-500 mt-2">Looks like you haven't added anything yet.</p>
                  <button onClick={toggleCart} className="mt-6 btn btn-primary px-8">Continue Shopping</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="h-24 w-20 flex-shrink-0 bg-slate-100 rounded-md overflow-hidden border border-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=200&q=80"
                        alt={item.variant.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 truncate">{item.variant.product.name}</h4>
                      <p className="text-sm text-slate-500 mb-2">
                        {item.variant.volume || item.variant.size || 'Standard'}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 bg-slate-50 rounded-md p-1 border border-slate-100">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">${(item.variant.selling_price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <Link 
                  to="/checkout" 
                  onClick={toggleCart}
                  className="w-full btn btn-primary py-4 text-lg shadow-lg shadow-primary-200 rounded-none"
                >
                  Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
