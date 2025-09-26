'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from './hooks';
import { APP_ROUTES } from '@/shared/lib/config';
import { initializeAuth } from './utils';

const publicRoutes = [APP_ROUTES.LOGIN, APP_ROUTES.REGISTER];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    initializeAuth();

    const isPublicRoute = publicRoutes.includes(pathname as any);

    if (!isAuthenticated && !isPublicRoute) {
      router.push(APP_ROUTES.LOGIN);
    }

    if (isAuthenticated && isPublicRoute) {
      router.push(APP_ROUTES.TODOS);
    }
  }, [isAuthenticated, pathname, router]);

  return <>{children}</>;
}
