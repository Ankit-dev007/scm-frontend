'use client';

import Link from 'next/link';
import { dummyCategories } from '../data/dummyProducts';

export default function CategoryPills() {
  return (
    <nav className="sticky top-[56px] z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <ul className="flex items-center gap-2.5 px-4 py-3.5 overflow-x-auto no-scrollbar list-none m-0 p-0">
        {dummyCategories.map((cat) => {
          const isAll = cat.slug === 'all';
          const isSale = cat.slug === 'sale';

          return (
            <li key={cat._id} className="flex-shrink-0">
              <Link
                href={`/category/${cat.slug}`}
                className={`
                  inline-flex items-center justify-center
                  px-5 py-2
                  rounded-full
                  text-[12px]
                  font-medium
                  tracking-wide
                  whitespace-nowrap
                  transition-all
                  duration-200
                  no-underline
                  ${
                    isAll
                      ? 'bg-black text-white shadow-sm hover:bg-gray-800'
                      : isSale
                      ? 'bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100'
                      : 'bg-gray-50 text-gray-700 border border-transparent hover:bg-gray-100'
                  }
                `}
              >
                {cat.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
