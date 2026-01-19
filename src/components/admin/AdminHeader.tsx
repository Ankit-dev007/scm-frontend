'use client';

import { usePathname } from 'next/navigation';
import { HiMenuAlt2 } from 'react-icons/hi';

interface AdminHeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function AdminHeader({ isSidebarOpen, onToggleSidebar }: AdminHeaderProps) {
  const pathname = usePathname();
  
  // Generate Breadcrumb / Title from Pathname
  // /admin/products -> Products, /admin/products/add -> Add Product
  const pathSegments = pathname.split('/').filter(segment => segment !== 'admin' && segment !== '');
  const title = pathSegments.length === 0 
    ? 'Dashboard' 
    : pathSegments.map(s => s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ')).join(' / ');

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20 h-16 shrink-0">
      <div className="h-full px-4 md:px-8 flex items-center justify-between">
        
        {/* Left: Toggle & Title */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleSidebar}
            className="p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-label="Toggle Sidebar"
          >
            <HiMenuAlt2 className="w-6 h-6" />
          </button>

          <h1 className="text-xl font-bold font-serif text-gray-900 tracking-tight hidden sm:block">
            {title}
          </h1>
        </div>

        {/* Right: User Profile */}
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-gray-900 leading-none">Admin User</p>
                    <p className="text-xs text-gray-500 mt-1">Super Admin</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                    SC
                </div>
            </div>
        </div>
      </div>
    </header>
  );
}
