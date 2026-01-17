'use client';

import { useEffect, useState } from 'react';
import api from '../../../lib/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/orders');
            setOrders(data);
        } catch (error) {
            console.error(error);
        }
    };
    fetchOrders();
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
      try {
          await api.put(`/orders/${id}`, { status: newStatus });
          // Refresh orders or update local state
          setOrders(orders.map((o: any) => o._id === id ? { ...o, status: newStatus } : o) as any);
      } catch (error) {
          console.error(error);
          alert('Failed to update status');
      }
  };

  return (
    <div>
       <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Customer Orders</h1>
       <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order: any) => (
              <tr key={order._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order._id.substring(0, 8)}...</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm text-gray-900">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-gray-500 text-xs">{order.mobileNumber}</p>
                    <p className="text-gray-500 text-xs truncate max-w-xs">{order.address}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.productId ? order.productId.name : 'Deleted Product'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={order.status}
                    onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                    className={`text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-1 cursor-pointer ${
                        order.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                        order.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                        'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
             {orders.length === 0 && (
                <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No orders found.</td>
                </tr>
            )}
          </tbody>
        </table>
       </div>
    </div>
  );
}
