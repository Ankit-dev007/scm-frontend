'use client';

import Link from 'next/link';
import { useStorage } from '@/context/StorageContext';
import { usePathname } from 'next/navigation';

export default function CategoryPills() {
  const { categories } = useStorage();
  const pathname = usePathname();

  // "All" is active if we are on the home page "/"
  // "Sale" is active if we are on "/category/sale" (assuming sale is a category or separate route)
  // Others are active if pathname includes their slug
  
  const isActive = (slug: string) => {
    if (slug === 'all') return pathname === '/';
    return pathname === `/category/${slug}`;
  };

  return (
    <nav className="sticky top-[56px] z-30 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[100vw] overflow-x-auto scrollbar-hide">
          <ul className="flex items-center gap-3 px-4 py-3 min-w-max">
            {/* Hardcoded 'All' pill if not in categories list, or handle logic */}
            <li key="all-pill">
                <Link
                    href="/"
                    className={`
                        inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border
                        ${isActive('all') 
                            ? 'bg-black text-white border-black shadow-md transform scale-105' 
                            : 'bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black'}
                    `}
                >
                    All
                </Link>
            </li>

            {categories.map((cat) => {
               if (cat.slug === 'all') return null; // specific handling if 'all' is in DB

               const active = isActive(cat.slug);
               const isSale = cat.slug.toLowerCase() === 'sale';
               
               return (
                <li key={cat._id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`
                      inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border
                      ${active 
                        ? 'bg-black text-white border-black shadow-md transform scale-105' 
                        : isSale
                            ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100 hover:border-red-200' 
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-black'
                      }
                    `}
                  >
                    {cat.name}
                  </Link>
                </li>
              );
            })}
          </ul>
      </div>
    </nav>
  );
}
