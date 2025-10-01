// features/auth/lib/auth-service.ts
export const authService = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    return data;
  },

  logout: async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
    });
  },
};
