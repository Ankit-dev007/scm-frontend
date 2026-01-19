'use client';

import { useStorage } from '@/context/StorageContext';
import AdminCard from '@/components/admin/AdminCard';
import { HiClipboardList, HiEye, HiDownload } from 'react-icons/hi';

export default function OrdersPage() {
  const { orders } = useStorage();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-serif font-bold text-gray-900">Orders</h1>
            <p className="text-sm text-gray-500 mt-1">Track and manage customer orders.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-all">
            <HiDownload className="w-4 h-4 text-gray-500" />
            Export CSV
        </button>
      </div>

      <AdminCard className="p-0 overflow-hidden border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-gray-100">
                    <tr>
                        <th className="px-6 py-4">Order ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {orders.map((order) => (
                        <tr key={order._id} className="hover:bg-gray-50/80 transition-colors group">
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-500">#{order._id.slice(-8)}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shadow-sm">
                                        {order.customerName.charAt(0)}
                                    </div>
                                    <span className="font-semibold text-gray-900 text-sm">{order.customerName}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</td>
                            <td className="px-6 py-4 font-bold text-gray-900 font-mono tracking-tight">₹{order.total.toLocaleString()}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border
                                    ${order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : ''} 
                                    ${order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-100' : ''}
                                    ${order.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : ''}
                                `}>
                                    {order.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-gray-400 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-gray-100">
                                    <HiEye className="w-5 h-5" />
                                </button>
                            </td>
                        </tr>
                    ))}
                    {orders.length === 0 && (
                        <tr>
                            <td colSpan={6} className="px-6 py-16 text-center text-gray-500">
                                <div className="flex flex-col items-center justify-center">
                                    <HiClipboardList className="w-12 h-12 text-gray-300 mb-3" />
                                    <p className="font-medium">No orders found.</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </AdminCard>
    </div>
  );
}
