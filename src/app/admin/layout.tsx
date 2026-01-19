'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Close sidebar on mobile route change
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [pathname]);

  // Initial Check for Mobile
  useEffect(() => {
    setMounted(true);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (pathname === '/admin/login') {
        if (isAdmin) {
             router.push('/admin/dashboard');
        }
        return;
    }

    if (!isAdmin) {
      router.push('/admin/login');
    }
  }, [isAdmin, pathname, router, mounted]);

  // Prevent flash of content
  if (!mounted) return null;

  if (pathname === '/admin/login') {
      return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans antialiased">{children}</div>;
  }

  if (!isAdmin) {
      return null;
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans antialiased text-gray-900 relative">
      
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Fixed Sidebar */}
      <AdminSidebar isOpen={isSidebarOpen} />
      
      {/* Main Content Area - Shifts based on Sidebar */}
      <div 
        className={`
            flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out
            ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}
        `}
      >
         <AdminHeader 
            isSidebarOpen={isSidebarOpen} 
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
         />
         
         <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {children}
            </div>
         </main>
      </div>
    </div>
  );
}
