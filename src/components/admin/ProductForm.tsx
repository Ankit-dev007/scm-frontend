'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStorage, Product } from '@/context/StorageContext';

interface ProductFormProps {
  initialData?: Product;
  isEdit?: boolean;
}

export default function ProductForm({ initialData, isEdit = false }: ProductFormProps) {
  const router = useRouter();
  const { addProduct, updateProduct, categories } = useStorage();

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    mrp: 0,
    category: { name: '', slug: '' },
    images: [''],
    status: 'Active'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'category') {
        const selectedCat = categories.find(c => c.slug === value);
        if (selectedCat) {
            setFormData(prev => ({ ...prev, category: { name: selectedCat.name, slug: selectedCat.slug } }));
        }
    } else if (name === 'image') {
        setFormData(prev => ({ ...prev, images: [value] }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.price || !formData.category?.slug) {
        alert('Please fill required fields');
        return;
    }

    const productPayload = {
        ...formData,
        slug: formData.slug || formData.name?.toLowerCase().replace(/ /g, '-') || 'temp-slug'
    } as Product;

    if (isEdit && initialData?._id) {
        updateProduct(initialData._id, productPayload);
    } else {
        addProduct({ ...productPayload, _id: Date.now().toString() });
    }

    router.push('/admin/products');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
            <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">MRP (₹)</label>
            <input
            type="number"
            name="mrp"
            value={formData.mrp}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          name="category"
          value={formData.category?.slug || ''}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
              <option key={cat._id} value={cat.slug}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
        <input
          type="text"
          name="image"
          value={formData.images ? formData.images[0] : ''}
          onChange={handleChange}
          required
          placeholder="https://..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
        {formData.images && formData.images[0] && (
            <div className="mt-2 w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                <img src={formData.images[0]} alt="Preview" className="w-full h-full object-cover" />
            </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
            Cancel
        </button>
        <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
            {isEdit ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
