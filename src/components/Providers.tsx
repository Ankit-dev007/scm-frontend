'use client';

import { AuthProvider } from '@/context/AuthContext';
import { StorageProvider } from '@/context/StorageContext';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <StorageProvider>
        {children}
      </StorageProvider>
    </AuthProvider>
  );
}
