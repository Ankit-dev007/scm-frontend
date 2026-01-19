'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import ProductCard from '../../../../components/ProductCard';
import { useStorage } from '@/context/StorageContext';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { products: allProducts, categories } = useStorage();

  // 1. Find the Category Details (for the title)
  const categoryInfo = categories.find(c => c.slug === slug);
  const pageTitle = categoryInfo ? categoryInfo.name : slug.replace('-', ' ');

  // 2. Filter Products
  const products = slug === 'all' 
      ? allProducts 
      : allProducts.filter(p => p.category.slug === slug);

  return (
    <div className="bg-white min-h-screen pb-12">
       {/* Header Section */}
      <div className="bg-gray-50 pt-6 pb-6 px-4 text-center border-b border-gray-100">
          <span className="text-[10px] text-gray-500 font-semibold tracking-[0.2em] uppercase block mb-2">Collection</span>
          <h1 className="text-2xl font-serif font-bold text-gray-900 capitalize">
            {pageTitle}
          </h1>
      </div>

      {/* Product Grid - Matches Home Page */}
      <section className="px-4 py-5">
        {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-5">
            {products.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
            </div>
        ) : (
             <div className="text-center py-20">
                <p className="text-gray-400 text-sm font-serif italic mb-4">No items found.</p>
                <a href="/category/all" className="inline-block border-b border-black pb-1 text-[10px] font-bold uppercase tracking-widest hover:text-gold hover:border-gold transition-colors">
                    View All Products
                </a>
            </div>
        )}
        
        {/* Bottom Spacing */}
        <div className="h-8"></div>
      </section>
    </div>
  );
}
