'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AdminSidebar from '../../components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Skip check for login page
    if (pathname === '/admin/login') {
        setAuthorized(true);
        return;
    }

    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      router.push('/admin/login');
    } else {
      setAuthorized(true);
    }
  }, [router, pathname]);

  if (pathname === '/admin/login') {
      return <>{children}</>;
  }

  if (!authorized) {
      return null; // Or loading spinner
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 p-8 overflow-y-auto max-h-screen">
        {children}
      </div>
    </div>
  );
}
