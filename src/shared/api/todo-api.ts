// shared/api/todo-api.ts
import { CreateTodoDto, Todo, UpdateTodoDto } from '@/entities/todo/types';
import { getServerToken } from '@/shared/lib/server-auth';

// Server-side функции
export async function getTodos(): Promise<Todo[]> {
  const token = await getServerToken();

  if (!token) {
    throw new Error('Not authenticated');
  }

  if (!process.env.INTERNAL_API_URL) {
    throw new Error('INTERNAL_API_URL is not configured');
  }

  try {
    const response = await fetch(`${process.env.INTERNAL_API_URL}/todos`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication failed');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API connection failed:', error);
    throw new Error('Failed to fetch todos');
  }
}

// Client-side функции (обновленные)
export const todoApi = {
  createTodo: async (data: CreateTodoDto) => {
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create todo');
    }

    return response.json();
  },

  updateTodo: async (id: string, data: UpdateTodoDto) => {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update todo');
    }

    return response.json();
  },

  deleteTodo: async (id: string) => {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }

    return response.json();
  },
};
