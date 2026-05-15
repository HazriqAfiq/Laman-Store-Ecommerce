import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import useCartStore from '../store/cartStore';
import api from '../services/api';
import { 
  CreditCard, 
  Truck, 
  CheckCircle, 
  ChevronRight, 
  MapPin, 
  Loader2,
  ArrowLeft
} from 'lucide-react';

const Checkout = () => {
  const { items, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    shipping_address: '',
    payment_method: 'credit_card',
  });
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => sum + (item.variant.selling_price * item.quantity), 0);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      await api.post('/orders/checkout', formData);
      clearCart();
      setStep(3);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28 lg:pt-32">
        {/* Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`h-10 w-10 rounded-md flex items-center justify-center font-bold border-2 transition-all ${
                step >= s ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white border-slate-200 text-slate-400'
              }`}>
                {step > s ? <CheckCircle className="h-6 w-6" /> : s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-1 mx-2 rounded-md ${step > s ? 'bg-primary-600' : 'bg-slate-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 items-start">
          <div className="lg:col-span-7">
            {step === 1 && (
              <div className="bg-white p-8 rounded-md shadow-sm border border-slate-100">
                <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center">
                  <MapPin className="mr-3 text-primary-600" />
                  Shipping Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Delivery Address</label>
                    <textarea
                      rows="4"
                      className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Street address, city, state, zip code..."
                      value={formData.shipping_address}
                      onChange={(e) => setFormData({...formData, shipping_address: e.target.value})}
                    />
                  </div>
                  <button 
                    disabled={!formData.shipping_address}
                    onClick={() => setStep(2)}
                    className="w-full btn btn-primary py-4 text-lg mt-4 disabled:opacity-50"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-8 rounded-md shadow-sm border border-slate-100">
                <button onClick={() => setStep(1)} className="text-slate-400 hover:text-slate-600 mb-4 flex items-center text-sm font-medium">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to shipping
                </button>
                <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center">
                  <CreditCard className="mr-3 text-primary-600" />
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <div 
                    onClick={() => setFormData({...formData, payment_method: 'credit_card'})}
                    className={`p-6 rounded-md border-2 cursor-pointer transition-all ${
                      formData.payment_method === 'credit_card' ? 'border-primary-600 bg-primary-50' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CreditCard className="h-6 w-6 text-slate-600 mr-4" />
                        <span className="font-bold">Credit / Debit Card</span>
                      </div>
                      <div className={`h-5 w-5 rounded-full border-2 ${
                        formData.payment_method === 'credit_card' ? 'border-primary-600 bg-primary-600' : 'border-slate-300'
                      }`} />
                    </div>
                  </div>
                  
                  <div 
                    onClick={() => setFormData({...formData, payment_method: 'cod'})}
                    className={`p-6 rounded-md border-2 cursor-pointer transition-all ${
                      formData.payment_method === 'cod' ? 'border-primary-600 bg-primary-50' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Truck className="h-6 w-6 text-slate-600 mr-4" />
                        <span className="font-bold">Cash on Delivery</span>
                      </div>
                      <div className={`h-5 w-5 rounded-full border-2 ${
                        formData.payment_method === 'cod' ? 'border-primary-600 bg-primary-600' : 'border-slate-300'
                      }`} />
                    </div>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full btn btn-primary py-4 text-lg mt-8 shadow-xl shadow-primary-100"
                  >
                    {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : `Place Order ($${subtotal.toFixed(2)})`}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white p-12 rounded-md shadow-sm border border-slate-100 text-center">
                <div className="inline-flex items-center justify-center h-20 w-20 bg-green-100 text-green-600 rounded-full mb-6">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4">Order Successful!</h2>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">
                  Thank you for shopping with Laman Store. Your order has been placed and is being processed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/" className="btn btn-primary px-8 py-3">Return Home</Link>
                  <Link to="/orders" className="btn btn-secondary px-8 py-3">View Orders</Link>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {step < 3 && (
            <div className="lg:col-span-5 mt-10 lg:mt-0">
              <div className="bg-white p-8 rounded-md shadow-sm border border-slate-100 sticky top-24">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
                <div className="space-y-4 max-h-96 overflow-y-auto mb-6 pr-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="h-16 w-16 bg-slate-100 rounded-md overflow-hidden flex-shrink-0">
                        <img src="https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=100&q=80" alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{item.variant.product.name}</p>
                        <p className="text-xs text-slate-500">{item.quantity} x ${item.variant.selling_price}</p>
                      </div>
                      <p className="text-sm font-bold text-slate-900">${(item.variant.selling_price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-6 border-t border-slate-100">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-black text-slate-900 pt-3 border-t border-slate-100">
                    <span>Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Checkout;
