'use client';

import { useEffect, useState } from 'react';
import api from '../../../lib/api';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
          await api.put(`/categories/${editingId}`, { name, description });
      } else {
          await api.post('/categories', { name, description });
      }
      setName('');
      setDescription('');
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      alert('Error saving category');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/categories/${id}`);
            fetchCategories();
        } catch (error) {
            alert('Error deleting category');
        }
    }
  };

  const handleEdit = (category: any) => {
      setName(category.name);
      setDescription(category.description || '');
      setEditingId(category._id);
  };

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Manage Categories</h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Category' : 'Add New Category'}</h2>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
              <input 
                 type="text" 
                 placeholder="Category Name" 
                 className="border p-2 rounded flex-1"
                 value={name}
                 onChange={(e) => setName(e.target.value)}
                 required
              />
              <input 
                 type="text" 
                 placeholder="Description (Optional)" 
                 className="border p-2 rounded flex-1"
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-gold text-white px-6 py-2 rounded hover:bg-gold-dark font-medium"
              >
                  {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                  <button 
                  type="button" 
                  onClick={() => { setEditingId(null); setName(''); setDescription(''); }}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400 font-medium"
                >
                    Cancel
                </button>
              )}
          </form>
      </div>

      {/* List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {categories.map((category: any) => (
              <tr key={category._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{category.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.slug}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{category.description}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEdit(category)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(category._id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
             {categories.length === 0 && (
                <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No categories found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
