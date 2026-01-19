'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { HiHome, HiShoppingBag, HiCollection, HiClipboardList, HiCog, HiLogout, HiExternalLink } from 'react-icons/hi';
import React from 'react';

interface AdminSidebarProps {
    isOpen: boolean;
}

const AdminSidebar = ({ isOpen }: AdminSidebarProps) => {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: HiHome },
    { name: 'Products', path: '/admin/products', icon: HiShoppingBag },
    { name: 'Categories', path: '/admin/categories', icon: HiCollection },
    { name: 'Orders', path: '/admin/orders', icon: HiClipboardList },
    { name: 'Settings', path: '/admin/settings', icon: HiCog },
  ];

  return (
    <>
      <aside 
        className={`
            fixed top-0 left-0 z-40 h-screen bg-[#1A1C23] text-gray-400 border-r border-[#2A2D35]
            transition-all duration-300 ease-in-out overflow-hidden
            ${isOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-0 lg:translate-x-0'}
        `}
        style={{ width: isOpen ? '16rem' : '0' }}
      >
        
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-[#2A2D35] bg-[#1A1C23] whitespace-nowrap">
            <Link href="/admin/dashboard" className="text-xl font-serif font-bold text-white tracking-widest flex items-center gap-2">
               SHREE<span className="text-indigo-500">.</span>
            </Link>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto overflow-x-hidden scrollbar-hide">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Main Menu</p>
          
          <div className="space-y-1">
              {navItems.map((item) => {
                  const isActive = pathname.startsWith(item.path);
                  const Icon = item.icon;
                  
                  return (
                      <Link 
                          key={item.path} 
                          href={item.path} 
                          className={`
                              group flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200
                              ${isActive 
                                  ? 'bg-indigo-600/10 text-indigo-400' 
                                  : 'hover:bg-[#2A2D35] hover:text-white'
                              }
                          `}
                      >
                      <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-indigo-400' : 'text-gray-500 group-hover:text-white'}`} />
                      <span className="whitespace-nowrap">
                          {item.name}
                      </span>
                      </Link>
                  );
              })}
          </div>

          <div className="mt-8">
              <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Shortcuts</p>
              <Link 
                  href="/" 
                  target="_blank"
                  className="group flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg hover:bg-[#2A2D35] hover:text-white transition-all duration-200"
              >
                  <HiExternalLink className="w-5 h-5 text-gray-500 group-hover:text-white" />
                  <span className="whitespace-nowrap">
                      View Store
                  </span>
              </Link>
          </div>
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-[#2A2D35] bg-[#13151b]">
          <button 
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-400/10 hover:text-red-300 rounded-lg transition-colors"
          >
             <HiLogout className="w-5 h-5" />
             <span className="whitespace-nowrap">
                  Sign Out
             </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;

