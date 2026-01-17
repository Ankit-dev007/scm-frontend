'use client';

import Link from 'next/link';
import { useState } from 'react';
import { HiMenu, HiX, HiShoppingBag, HiSearch } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 h-14">
      <div className="h-full px-4 flex justify-between items-center relative">
          
          {/* Left: Mobile Menu */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-gray-700 hover:text-gold focus:outline-none"
          >
             {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>

          {/* Center: Brand Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
             <Link href="/" className="flex items-center">
              <span className="text-xl font-serif font-bold text-gray-900 tracking-widest uppercase">
                Shree<span className="text-gold">.</span>
              </span>
            </Link>
          </div>

          {/* Right: Search Icon */}
          <div className="flex items-center">
             <button className="p-1 text-gray-700 hover:text-gold">
                <HiSearch className="w-5 h-5" />
             </button>
          </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link
              href="/"
              className="block text-gray-600 hover:text-gold px-3 py-3 rounded-md text-base font-medium uppercase tracking-wider border-b border-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/category/all"
              className="block text-gray-600 hover:text-gold px-3 py-3 rounded-md text-base font-medium uppercase tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              Collection
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
