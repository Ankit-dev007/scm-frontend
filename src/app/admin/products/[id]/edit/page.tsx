'use client';

import { useEffect, useState } from 'react';
import ProductForm from '@/components/admin/ProductForm';
import { useStorage, Product } from '@/context/StorageContext';
import { useParams, useRouter } from 'next/navigation';

export default function EditProductPage() {
  const { id } = useParams();
  const { products } = useStorage();
  const [product, setProduct] = useState<Product | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (id) {
        const found = products.find(p => p._id === id);
        if (found) {
            setProduct(found);
        } else {
            router.push('/admin/products');
        }
    }
  }, [id, products, router]);

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Product: {product.name}</h2>
      <ProductForm initialData={product} isEdit={true} />
    </div>
  );
}
