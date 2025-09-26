import { CreateTodoDto, Todo, UpdateTodoDto } from '@/entities/todo/types';
import { apiClient } from './client';

// shared/api/todo-api.ts
export async function getTodos(): Promise<Todo[]> {
  // Проверяем доступность API URL
  if (!process.env.NEXT_PUBLIC_API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured');
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos`, {
      headers: {
        'Content-Type': 'application/json',
        // Пока без авторизации для упрощения сборки
      },
      cache: 'no-store', // Динамические данные
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API connection failed:', error);
    throw new Error('Failed to connect to API server. Please ensure the backend is running.');
  }
}

// Client-side API функции (вызываются в client components)
export const todoApi = {
  createTodo: (data: CreateTodoDto) => apiClient.post('/todos', data),
  updateTodo: (id: string, data: UpdateTodoDto) => apiClient.patch(`/todos/${id}`, data),
  deleteTodo: (id: string) => apiClient.delete(`/todos/${id}`),
};
