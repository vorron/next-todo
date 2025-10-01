'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { loginSchema } from '../model/schemas';
import { LoginCredentials } from '../model/types';

export async function loginAction(credentials: LoginCredentials) {
  try {
    // Валидация
    const validatedData = loginSchema.parse(credentials);

    const response = await fetch(`${process.env.INTERNAL_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validatedData),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    const { access_token, user } = await response.json();

    // Устанавливаем cookie
    const cookieStore = await cookies();
    cookieStore.set('auth-token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return { success: true, user };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Login failed',
    };
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
  redirect('/login');
}
