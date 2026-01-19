'use client';

import ProductForm from '@/components/admin/ProductForm';

export default function AddProductPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
      <ProductForm />
    </div>
  );
}
