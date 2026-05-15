import AdminLayout from '../../layouts/AdminLayout';
import { ShoppingCart, Package, Users, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">
          <ArrowUpRight className="h-3 w-3 mr-1" />
          {trend}
        </span>
      )}
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-black text-slate-900 mt-1">{value}</h3>
  </div>
);

const Dashboard = () => {
  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Sales" 
          value="$128,430" 
          icon={DollarSign} 
          trend="+12.5%" 
          color="bg-primary-600"
        />
        <StatCard 
          title="Orders" 
          value="1,240" 
          icon={ShoppingCart} 
          trend="+8.2%" 
          color="bg-indigo-600"
        />
        <StatCard 
          title="Products" 
          value="45" 
          icon={Package} 
          color="bg-amber-600"
        />
        <StatCard 
          title="Customers" 
          value="850" 
          icon={Users} 
          trend="+5.1%" 
          color="bg-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
            <button className="text-primary-600 text-sm font-bold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-slate-400 text-sm border-b border-slate-100">
                  <th className="pb-4 font-medium">Order ID</th>
                  <th className="pb-4 font-medium">Customer</th>
                  <th className="pb-4 font-medium">Amount</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="text-sm">
                    <td className="py-4 font-medium text-slate-900">#ORD-123{i}</td>
                    <td className="py-4 text-slate-600">John Doe</td>
                    <td className="py-4 font-bold text-slate-900">$240.00</td>
                    <td className="py-4">
                      <span className="bg-yellow-50 text-yellow-600 px-2 py-1 rounded-full text-xs font-bold">Pending</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Top Categories</h3>
          <div className="space-y-6">
            {['Perfume', 'Shirts', 'Shoes', 'Pants'].map((cat, i) => (
              <div key={cat} className="flex items-center">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-bold text-slate-700">{cat}</span>
                    <span className="text-sm text-slate-500">{80 - (i * 10)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${80 - (i * 10)}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
