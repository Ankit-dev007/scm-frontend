'use client';

import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import CategoryPills from '../../components/CategoryPills'; // Fixed import path
import { useStorage } from '@/context/StorageContext';

export default function Home() {
  const { products } = useStorage();
  
  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Section - Balanced Proportions */}
      <section className="relative w-full h-[60vh] max-h-[500px] overflow-hidden bg-gray-100">
        <img
          src="/hero/bridal.jpg"
          alt="Shree Collection Bridal Jewellery"
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1935&auto=format&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-6">
          <div className="text-white max-w-md">
            <p className="text-[10px] tracking-[0.3em] uppercase mb-2 font-medium text-white/90">
              New Season
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
              Bridal Collection
            </h1>
            <Link
              href="/category/all"
              className="inline-block bg-white text-black px-7 py-2.5 text-[11px] font-bold uppercase tracking-widest rounded-full hover:bg-black hover:text-white transition-all shadow-lg"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <CategoryPills />


      {/* Product Grid */}
      <section className="px-4 py-5">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Bottom Spacing */}
        <div className="h-8"></div>
      </section>
    </div>
  );
}
