import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../model/types';

interface AuthStore extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true, // Начальная загрузка

      login: (token, user) => {
        // Сохраняем токен в localStorage для API клиента
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth-token', token);
        }
        set({ user, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth-token');
        }
        set({ user: null, isAuthenticated: false, isLoading: false });
      },

      setLoading: (loading) => set({ isLoading: loading }),

      hydrate: () => {
        // Гидратация состояния при монтировании
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('auth-token');
          set({ isLoading: false, isAuthenticated: !!token });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
