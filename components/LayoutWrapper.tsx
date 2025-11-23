'use client';

import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/auth';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import ProtectedRoute from './ProtectedRoute';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();

  // Public routes that don't need authentication
  const publicRoutes = ['/login', '/signup', '/verify-otp'];
  const isPublicRoute = publicRoutes.includes(pathname);

  // If it's a public route, render without sidebar/navbar
  if (isPublicRoute) {
    return <>{children}</>;
  }

  // Protected routes - show sidebar and navbar
  return (
    <ProtectedRoute>
      <Sidebar />
      <Navbar />
      <main className="lg:ml-64 pt-16 min-h-screen pb-6">
        {children}
      </main>
    </ProtectedRoute>
  );
}


