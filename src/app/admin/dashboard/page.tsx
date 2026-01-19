'use client';

import { useStorage } from '@/context/StorageContext';
import AdminCard from '@/components/admin/AdminCard';
import AdminStatCard from '@/components/admin/AdminStatCard';
import { HiTrendingUp, HiArchive, HiClipboardList, HiUsers, HiArrowRight } from 'react-icons/hi';
import Link from 'next/link';

export default function AdminDashboard() {
  const { products, categories, orders } = useStorage();

  return (
    <div className="space-y-8">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
            <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Overview of your store's performance and recent activity.</p>
        </div>
        <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
                Last 7 Days
             </button>
             <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-[0_4px_14px_0_rgba(79,70,229,0.3)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] transition-all transform hover:-translate-y-0.5">
                Export Report
             </button>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatCard 
            label="Total Revenue" 
            value={'₹' + orders.reduce((acc, order) => acc + order.total, 0).toLocaleString()} 
            icon={HiTrendingUp}
            trend="12% vs last month"
            trendUp={true}
        />
        <AdminStatCard 
            label="Total Orders" 
            value={orders.length} 
            icon={HiClipboardList}
            trend="8% vs last month"
            trendUp={true}
        />
        <AdminStatCard 
            label="Products" 
            value={products.length} 
            icon={HiArchive}
            trend="New inventory added"
            trendUp={true}
        />
        <AdminStatCard 
            label="Categories" 
            value={categories.length} 
            icon={HiUsers}
            trend="Stable"
            trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders - Takes 2/3 width */}
        <div className="lg:col-span-2">
            <AdminCard title="Recent Orders" action={<Link href="/admin/orders" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1">View All <HiArrowRight/></Link>}>
               <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-[10px] text-gray-400 uppercase tracking-widest border-b border-gray-100">
                            <tr>
                                <th className="py-4 font-semibold">Customer</th>
                                <th className="py-4 font-semibold">Date</th>
                                <th className="py-4 font-semibold">Total</th>
                                <th className="py-4 font-semibold text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {orders.slice(0, 5).map((order) => (
                              <tr key={order._id} className="group hover:bg-gray-50/50 transition-colors">
                                 <td className="py-4">
                                     <p className="text-sm font-bold text-gray-900">{order.customerName}</p>
                                     <p className="text-xs text-gray-400 font-mono">#{order._id}</p>
                                 </td>
                                 <td className="py-4 text-sm text-gray-500">
                                    {new Date(order.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                 </td>
                                 <td className="py-4 text-sm font-bold text-gray-900">
                                    ₹{order.total.toLocaleString()}
                                 </td>
                                 <td className="py-4 text-right">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide
                                        ${order.status === 'Delivered' ? 'bg-green-50 text-green-700' : ''}
                                        ${order.status === 'Shipped' ? 'bg-blue-50 text-blue-700' : ''}
                                        ${order.status === 'Pending' ? 'bg-yellow-50 text-yellow-700' : ''}
                                    `}>
                                        {order.status}
                                    </span>
                                 </td>
                              </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr><td colSpan={4} className="py-12 text-center text-gray-400 text-sm italic">No active orders found</td></tr>
                            )}
                        </tbody>
                    </table>
               </div>
            </AdminCard>
        </div>

        {/* Quick Actions */}
        <div>
            <AdminCard title="Quick Actions">
                <div className="space-y-4">
                    <QuickActionButton icon={HiArchive} label="Add New Product" href="/admin/products/add" />
                    <QuickActionButton icon={HiUsers} label="Create Category" href="/admin/categories" />
                    <QuickActionButton icon={HiClipboardList} label="Manage Orders" href="/admin/orders" />
                </div>
            </AdminCard>
        </div>
      </div>
    </div>
  );
}

function QuickActionButton({ icon: Icon, label, href }: { icon: any, label: string, href: string }) {
    return (
        <Link href={href} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 hover:shadow-sm transition-all group">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 text-gray-500 rounded-lg group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                    <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-900">{label}</span>
            </div>
            <HiArrowRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-400" />
        </Link>
    );
}
