import { apiClient } from '@/shared/api/client';
import { useAuthStore } from './hooks';

export const initializeAuth = () => {
  const { token } = useAuthStore.getState();
  if (token) {
    apiClient.setToken(token);
  }
};
