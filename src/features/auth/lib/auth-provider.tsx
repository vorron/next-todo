'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '../lib/auth-store';
import { APP_ROUTES } from '@/shared/lib/config';

const publicRoutes = [APP_ROUTES.LOGIN, APP_ROUTES.REGISTER, APP_ROUTES.HOME];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, hydrate } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    hydrate(); // Гидратируем состояние при монтировании
  }, [hydrate]);

  useEffect(() => {
    if (isLoading) return;

    const isPublicRoute = publicRoutes.includes(pathname as any);

    if (!isAuthenticated && !isPublicRoute) {
      router.push(APP_ROUTES.LOGIN);
      return;
    }

    if (isAuthenticated && isPublicRoute && pathname !== APP_ROUTES.HOME) {
      router.push(APP_ROUTES.TODOS);
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return <>{children}</>;
}
