import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Package, Calendar, Tag, ChevronRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders');
        setOrders(response.data.data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28 lg:pt-32">
        <h1 className="text-3xl font-black text-slate-900 mb-8">Your Orders</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 text-primary-600 animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-12 rounded-md shadow-sm border border-slate-100 text-center">
            <div className="p-6 bg-slate-50 rounded-md inline-block mb-4">
              <Package className="h-12 w-12 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No orders yet</h3>
            <p className="text-slate-500 mt-2">Start shopping to see your orders here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden"
              >
                <div className="p-6 border-b border-slate-50 flex flex-wrap justify-between items-center gap-4 bg-slate-50/50">
                  <div className="flex items-center space-x-6">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Order Number</p>
                      <p className="font-black text-slate-900">{order.order_number}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                      <p className="font-bold text-slate-700">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total</p>
                      <p className="font-black text-primary-600">${order.total_amount}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`px-4 py-1.5 rounded-md text-xs font-black uppercase tracking-widest ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="h-16 w-16 bg-slate-100 rounded-md overflow-hidden flex-shrink-0">
                            <img src="https://images.unsplash.com/photo-1594035910387-fea47734265f?auto=format&fit=crop&w=100&q=80" alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{item.variant.product.name}</p>
                            <p className="text-sm text-slate-500">
                              Qty: {item.quantity} • {item.variant.volume || item.variant.size || 'Standard'}
                            </p>
                          </div>
                        </div>
                        <p className="font-bold text-slate-900">${item.subtotal}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
