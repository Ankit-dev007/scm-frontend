'use client';

import { use } from 'react';
import Link from 'next/link';
import { useStorage } from '@/context/StorageContext';
import { HiArrowLeft, HiHeart, HiStar, HiShoppingBag, HiShieldCheck } from 'react-icons/hi';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { products } = useStorage();

  // Find Product from Context
  const product = products.find(p => p.slug === slug);

  if (!product) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-serif mb-4">Product Not Found</h2>
            <Link href="/" className="text-gold font-bold underline underline-offset-4">Return Home</Link>
        </div>
      );
  }

  // Calculate Discount
  const discount = product.mrp ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  return (
    <div className="bg-white min-h-screen pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto md:px-6 lg:px-8 md:py-12">
        
        {/* Mobile Back Button (Floating) */}
        <div className="fixed top-20 left-4 z-20 md:hidden">
            <Link href="/" className="bg-white/80 backdrop-blur-md shadow-sm rounded-full p-2.5 flex items-center justify-center text-gray-900 border border-gray-100">
                <HiArrowLeft className="w-5 h-5" />
            </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-16">
          {/* Image Gallery - Full Width Mobile */}
          <div className="relative w-full aspect-[4/5] md:aspect-square md:rounded-lg overflow-hidden bg-gray-50">
             <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== 'https://placehold.co/400x500/f3f4f6/a3a3a3?text=Jewellery') {
                    target.src = 'https://placehold.co/400x500/f3f4f6/a3a3a3?text=Jewellery';
                  }
                }}
             />
             <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-full p-2 shadow-sm">
                 <HiHeart className="w-6 h-6 text-gray-400 hover:text-red-500 transition-colors cursor-pointer" />
             </div>
          </div>

          {/* Product Info */}
          <div className="px-5 py-8 md:px-0 md:py-4">
              {/* Category Breadcrumb */}
              <div className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-4">
                  <Link href="/">Home</Link>
                  <span>/</span>
                  <Link href={`/category/${product.category.slug}`}>{product.category.name}</Link>
              </div>

              <h1 className="text-2xl md:text-4xl font-serif font-medium text-gray-900 mb-3 leading-tight">
                  {product.name}
              </h1>

              {/* Price Block */}
              <div className="flex items-baseline gap-3 mb-6 border-b border-gray-50 pb-6">
                   <p className="text-2xl md:text-3xl font-bold text-gray-900">
                    ₹{product.price.toLocaleString('en-IN')}
                   </p>
                   {product.mrp && (
                       <>
                        <p className="text-lg text-gray-400 line-through decoration-gray-300">
                            ₹{product.mrp.toLocaleString('en-IN')}
                        </p>
                        <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                            {discount}% OFF
                        </span>
                       </>
                   )}
              </div>
              
              <div className="prose prose-sm text-gray-600 mb-10 leading-relaxed max-w-none">
                  <p>{product.description}</p>
                   <ul className="list-disc pl-5 mt-4 space-y-1 text-gray-500">
                       <li>Premium Gold Plating</li>
                       <li>Nickel-free & Lead-free</li>
                       <li>Handcrafted perfection</li>
                   </ul>
              </div>

              {/* Trust Badges */}
               <div className="grid grid-cols-3 gap-4 mb-10">
                  <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                      <HiShieldCheck className="w-6 h-6 text-gold mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-wide text-gray-700">Certified<br/>Authentic</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                       <HiStar className="w-6 h-6 text-gold mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-wide text-gray-700">Premium<br/>Quality</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                       <HiShoppingBag className="w-6 h-6 text-gold mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-wide text-gray-700">Secure<br/>Shipping</span>
                  </div>
              </div>


              {/* Desktop Buttons (Hidden on Mobile) */}
              <div className="hidden md:flex space-x-4">
                  <Link 
                    href={`/order?productId=${product._id}`}
                    className="flex-1 bg-black text-white text-center py-4 rounded-none font-bold text-sm tracking-[0.2em] uppercase hover:bg-gold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                      Order Now
                  </Link>
                  <a 
                    href={`https://wa.me/?text=Hi, I am interested in ${product.name} - ${typeof window !== 'undefined' ? window.location.href : ''}`}
                    target="_blank"
                    className="flex-1 border border-black text-black text-center py-4 rounded-none font-bold text-sm tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
                  >
                      WhatsApp
                  </a>
              </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 md:hidden z-40 safe-bottom shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex space-x-3">
             <a 
                href={`https://wa.me/?text=Hi, I am interested in ${product.name}`}
                target="_blank"
                className="flex-[0.3] border border-gray-200 rounded-md flex items-center justify-center text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              >
                 <span className="text-xs font-bold uppercase tracking-wider">Chat</span>
              </a>
              <Link 
                href={`/order?productId=${product._id}`}
                className="flex-1 bg-black text-white rounded-md flex items-center justify-center font-bold uppercase tracking-widest text-sm py-3.5 shadow-md active:scale-[0.98] transition-transform"
               >
                  Order Now
               </Link>
          </div>
      </div>
    </div>
  );
}
