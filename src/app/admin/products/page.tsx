'use client';

import Link from 'next/link';
import { useStorage } from '@/context/StorageContext';
import { useState } from 'react';
import AdminCard from '@/components/admin/AdminCard';
import { HiPlus, HiPencilAlt, HiTrash, HiSearch, HiFilter } from 'react-icons/hi';

export default function ProductsPage() {
  const { products, deleteProduct } = useStorage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-serif font-bold text-gray-900">Products</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your store's inventory</p>
        </div>
        <Link 
            href="/admin/products/add"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-[0_4px_14px_0_rgba(79,70,229,0.4)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] transition-all transform hover:-translate-y-0.5"
        >
            <HiPlus className="w-5 h-5 mr-2" />
            Add Product
        </Link>
      </div>

      <AdminCard className="p-0 overflow-hidden border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        {/* Search & Filter Bar */}
        <div className="p-5 border-b border-gray-50 bg-white flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
                <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gray-50/50 focus:bg-white transition-all text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 bg-white shadow-sm transition-all">
                <HiFilter className="w-4 h-4 text-gray-400" />
                Filter
            </button>
        </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-bold text-gray-500 border-b border-gray-100">
                    <tr>
                        <th className="px-6 py-4">Product</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {filteredProducts.map((product) => (
                        <tr key={product._id} className="hover:bg-gray-50/80 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-gray-100 p-0.5 border border-gray-200 overflow-hidden shrink-0 shadow-sm">
                                        <img src={product.images[0]} alt="" className="w-full h-full object-cover rounded-md" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 line-clamp-1">{product.name}</p>
                                        <p className="text-xs text-gray-400 font-mono mt-0.5">ID: {product._id.slice(-6)}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100/80 text-gray-600 border border-gray-200/50">
                                    {product.category.name}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div>
                                    <span className="font-bold text-gray-900 font-mono tracking-tight">₹{product.price.toLocaleString()}</span>
                                    {product.mrp && <span className="text-xs text-gray-400 line-through ml-2">₹{product.mrp}</span>}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="flex items-center gap-2 text-xs font-medium text-green-700 bg-green-50 w-fit px-2.5 py-1 rounded-full border border-green-100">
                                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                   Active
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link 
                                        href={`/admin/products/${product._id}/edit`}
                                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        title="Edit"
                                    >
                                        <HiPencilAlt className="w-5 h-5" />
                                    </Link>
                                    <button 
                                        onClick={() => {
                                            if(confirm('Are you sure?')) deleteProduct(product._id);
                                        }}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <HiTrash className="w-5 h-5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                        <tr>
                            <td colSpan={5} className="px-6 py-16 text-center">
                                <div className="flex flex-col items-center justify-center text-gray-400">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                        <HiSearch className="w-8 h-8 text-gray-300" />
                                    </div>
                                    <p className="text-base font-medium text-gray-900">No products found</p>
                                    <p className="text-sm">Try adjusting your search terms or add a new product.</p>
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
