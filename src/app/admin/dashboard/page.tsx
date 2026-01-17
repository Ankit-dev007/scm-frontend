'use client';

import { useEffect, useState } from 'react';
import api from '../../../lib/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
      products: 0,
      categories: 0,
      orders: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
       try {
           // We can create a stats endpoint or just fetch counts
           // For now, let's just show placeholder or fetch array lengths (not efficient but works for MVP)
           const { data: products } = await api.get('/products'); // Paginated response
           const { data: categories } = await api.get('/categories');
           const { data: orders } = await api.get('/orders');

           setStats({
               products: products.products ? products.pages * 12 : 0, // Approx or need fetch all. 
               // Actually getProducts returns { products, page, pages }.
               // Let's just say "Latest Products" count 
               categories: categories.length,
               orders: orders.length
           });
       } catch (error) {
           console.error(error);
       }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-600">Total Categories</h3>
          <p className="text-3xl font-bold text-gold mt-2">{stats.categories}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-600">Total Orders</h3>
          <p className="text-3xl font-bold text-gold mt-2">{stats.orders}</p>
        </div>
        {/* Placeholder for Products since pagination makes correct count tricky without dedicated count API */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
           <h3 className="text-lg font-medium text-gray-600">Product Catalog</h3>
           <p className="text-sm text-gray-500 mt-2">Manage your inventory</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Welcome, Admin</h2>
        <p className="text-gray-600">
          Use the sidebar to manage categories, products, and view customer orders.
        </p>
      </div>
    </div>
  );
}
