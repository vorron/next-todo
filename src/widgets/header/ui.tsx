'use client';

import Link from 'next/link';
import { useAuthStore } from '@/features/auth/lib/hooks';
import { Button } from '@/shared/ui/button';
import { APP_ROUTES } from '@/shared/lib/config';

export function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    window.location.href = APP_ROUTES.HOME;
  };

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href={APP_ROUTES.HOME} className="text-xl font-bold text-blue-600">
          TodoApp
        </Link>

        <nav className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-gray-700">Hello, {user?.email}</span>
              <Link href={APP_ROUTES.TODOS} className="text-gray-600 hover:text-gray-900">
                My Todos
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href={APP_ROUTES.LOGIN}>
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link href={APP_ROUTES.REGISTER}>
                <Button size="sm">Sign Up</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
