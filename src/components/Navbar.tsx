'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { HiMenu, HiX, HiSearch } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* TOP NAVBAR */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 h-14">
        <div className="h-full px-4 flex justify-between items-center relative">
          
          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="text-gray-800 hover:text-gold"
            aria-label="Open menu"
          >
            <HiMenu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-xl font-serif font-bold tracking-widest uppercase"
          >
            Shree<span className="text-gold">.</span>
          </Link>

          {/* Search */}
          <button className="text-gray-800 hover:text-gold">
            <HiSearch className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* FULL SCREEN MENU OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 z-[100]">
          
          {/* Background Blur + Overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Content */}
          <div className="absolute inset-0 bg-white flex flex-col animate-fadeIn">

            {/* Header */}
            <div className="h-14 flex items-center justify-between px-4 border-b border-gray-100">
              <span className="text-lg font-serif font-bold tracking-widest uppercase">
                Shree<span className="text-gold">.</span>
              </span>
              <button onClick={() => setIsOpen(false)}>
                <HiX className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex-1 px-6 py-10 space-y-6">
              <MenuLink href="/" label="Home" close={setIsOpen} />
              <MenuLink href="/category/all" label="Collection" close={setIsOpen} />
              <MenuLink href="/category/sale" label="Sale" close={setIsOpen} />
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

/* Reusable Menu Link */
const MenuLink = ({
  href,
  label,
  close,
}: {
  href: string;
  label: string;
  close: (v: boolean) => void;
}) => (
  <Link
    href={href}
    onClick={() => close(false)}
    className="block text-2xl font-serif tracking-wide text-gray-900 hover:text-gold transition"
  >
    {label}
  </Link>
);
