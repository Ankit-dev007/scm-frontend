'use client';

import { useState } from 'react';
import { useStorage } from '@/context/StorageContext';
import AdminCard from '@/components/admin/AdminCard';
import AdminButton from '@/components/admin/AdminButton';
import { HiCollection, HiTrash, HiTag } from 'react-icons/hi';

export default function CategoriesPage() {
  const { categories, addCategory, deleteCategory } = useStorage();
  const [newCategory, setNewCategory] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;

    const slug = newCategory.toLowerCase().replace(/ /g, '-');
    addCategory({ _id: Date.now().toString(), name: newCategory, slug });
    setNewCategory('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* List */}
        <div className="lg:col-span-2 space-y-6">
            <AdminCard title={`All Categories (${categories.length})`}>
                <div className="space-y-3">
                    {categories.map((cat) => (
                        <div key={cat._id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm group hover:border-indigo-200 hover:shadow-md transition-all duration-200">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                    <HiTag className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{cat.name}</p>
                                    <p className="text-xs text-gray-400 font-mono tracking-tight group-hover:text-indigo-400">/{cat.slug}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => {
                                    if(confirm(`Delete category "${cat.name}"?`)) deleteCategory(cat._id);
                                }}
                                className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete Category"
                            >
                                <HiTrash className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                    {categories.length === 0 && <p className="text-gray-500 text-center py-4 italic">No categories created yet.</p>}
                </div>
            </AdminCard>
        </div>

        {/* Add New */}
        <div className="h-fit">
             <AdminCard title="Add Category" className="sticky top-24">
                <form onSubmit={handleAdd} className="space-y-5">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Category Name</label>
                        <input 
                            type="text" 
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-gray-900 placeholder:text-gray-300"
                            placeholder="e.g. Bridal Sets"
                        />
                        <p className="text-xs text-gray-400 mt-2">Slug will be generated automatically.</p>
                    </div>
                    <AdminButton type="submit" className="w-full py-3" disabled={!newCategory.trim()}>
                        Create Category
                    </AdminButton>
                </form>
             </AdminCard>
        </div>
    </div>
  );
}
