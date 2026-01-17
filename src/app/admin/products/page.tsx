'use client';

import { useEffect, useState } from 'react';
import api from '../../../lib/api';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
      name: '',
      price: 0,
      description: '',
      category: '',
      image: '',
  });
  const [uploading, setUploading] = useState(false);

  const fetchProducts = async () => {
    try {
        // Fetch all products (pagination might be an issue, typically admins need search or table pagination)
        // For MVP, fetch pageSize 100?
        const { data } = await api.get('/products?pageNumber=1'); 
        setProducts(data.products); 
    } catch (error) {
        console.error(error);
    }
  };

  const fetchCategories = async () => {
      try {
          const { data } = await api.get('/categories');
          setCategories(data);
      } catch (error) {
          console.error(error);
      }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const formData = new FormData();
          formData.append('image', file);
          setUploading(true);
          try {
              const { data } = await api.post('/upload', formData, {
                  headers: { 'Content-Type': 'multipart/form-data' }
              });
              setFormData((prev) => ({ ...prev, image: data }));
          } catch (error) {
              console.error(error);
              alert('Image upload failed');
          } finally {
              setUploading(false);
          }
      }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const productData = {
            ...formData,
            images: formData.image ? [formData.image] : []
        };

        if (editingId) {
            await api.put(`/products/${editingId}`, productData);
        } else {
            await api.post('/products', productData);
        }
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ name: '', price: 0, description: '', category: '', image: '' });
        fetchProducts();
    } catch (error) {
        console.error(error);
        alert('Error saving product');
    }
  };

  const handleDelete = async (id: string) => {
      if (confirm('Delete product?')) {
          try {
              await api.delete(`/products/${id}`);
              fetchProducts();
          } catch (error) {
              console.error(error);
              alert('Error deleting product');
          }
      }
  };

  const openEdit = (product: any) => {
      setEditingId(product._id);
      setFormData({
          name: product.name,
          price: product.price,
          description: product.description,
          category: product.category?._id || product.category, // Handle populate or ID
          image: product.images?.[0] || ''
      });
      setIsModalOpen(true);
  };

  return (
    <div>
       <div className="flex justify-between items-center mb-8">
           <h1 className="text-3xl font-serif font-bold text-gray-900">Manage Products</h1>
           <button 
             onClick={() => {
                 setEditingId(null);
                 setFormData({ name: '', price: 0, description: '', category: '', image: '' });
                 setIsModalOpen(true);
             }}
             className="bg-gold text-white px-4 py-2 rounded hover:bg-gold-dark"
           >
               + Add Product
           </button>
       </div>

       {/* Modal */}
       {isModalOpen && (
           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
               <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                   <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                   <form onSubmit={handleSubmit} className="space-y-4">
                       <div>
                           <label className="block text-sm font-medium mb-1">Name</label>
                           <input 
                             type="text"
                             required
                             className="w-full border p-2 rounded"
                             value={formData.name}
                             onChange={(e) => setFormData({...formData, name: e.target.value})}
                           />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                           <div>
                               <label className="block text-sm font-medium mb-1">Price</label>
                               <input 
                                 type="number"
                                 required
                                 className="w-full border p-2 rounded"
                                 value={formData.price}
                                 onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium mb-1">Category</label>
                               <select
                                 required
                                 className="w-full border p-2 rounded"
                                 value={formData.category}
                                 onChange={(e) => setFormData({...formData, category: e.target.value})}
                               >
                                   <option value="">Select Category</option>
                                   {categories.map((c: any) => (
                                       <option key={c._id} value={c._id}>{c.name}</option>
                                   ))}
                               </select>
                           </div>
                       </div>
                       
                       <div>
                           <label className="block text-sm font-medium mb-1">Description</label>
                           <textarea
                             required
                             rows={3}
                             className="w-full border p-2 rounded"
                             value={formData.description}
                             onChange={(e) => setFormData({...formData, description: e.target.value})}
                           />
                       </div>

                       <div>
                           <label className="block text-sm font-medium mb-1">Image</label>
                           <div className="flex items-center space-x-4">
                               <input 
                                 type="file"
                                 onChange={handleUpload}
                                 className="block w-full text-sm text-gray-500
                                   file:mr-4 file:py-2 file:px-4
                                   file:rounded-full file:border-0
                                   file:text-sm file:font-semibold
                                   file:bg-gold file:text-white
                                   hover:file:bg-gold-dark
                                 "
                               />
                               {uploading && <span className="text-gray-500 text-sm">Uploading...</span>}
                           </div>
                           {formData.image && (
                               <div className="mt-2 h-20 w-20 relative">
                                   <img src={formData.image} alt="Preview" className="h-full w-full object-cover rounded" />
                               </div>
                           )}
                       </div>

                       <div className="flex justify-end space-x-4 mt-6">
                           <button 
                             type="button"
                             onClick={() => setIsModalOpen(false)}
                             className="px-4 py-2 border rounded hover:bg-gray-100"
                           >
                               Cancel
                           </button>
                           <button 
                             type="submit"
                             disabled={uploading}
                             className="px-6 py-2 bg-gold text-white rounded hover:bg-gold-dark disabled:opacity-50"
                           >
                               {editingId ? 'Update' : 'Create'}
                           </button>
                       </div>
                   </form>
               </div>
           </div>
       )}

       {/* Table */}
       <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product: any) => (
              <tr key={product._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                            {product.images?.[0] ? (
                                <img className="h-10 w-10 rounded-full object-cover" src={product.images[0]} alt="" />
                            ) : (
                                <div className="h-10 w-10 rounded-full bg-gray-200"></div>
                            )}
                        </div>
                        <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{product.price}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category?.name || 'Uncategorized'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => openEdit(product)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
             {products.length === 0 && (
                <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No products found.</td>
                </tr>
            )}
          </tbody>
        </table>
       </div>
    </div>
  );
}
