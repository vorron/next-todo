'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TodoList } from '@/features/todo/ui/todo-list';
import { apiClient } from '@/shared/api/client';
import { Button } from '@/shared/ui/button';
import { APP_ROUTES } from '@/shared/lib/config';
import { Todo } from '@/entities/todo/types';

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const data = await apiClient.get<Todo[]>('/todos');
      setTodos(data);
    } catch (error) {
      console.error('Failed to load todos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Todos</h1>
        <Link href={APP_ROUTES.TODO_CREATE}>
          <Button>Add New Todo</Button>
        </Link>
      </div>

      <TodoList todos={todos} onTodoUpdate={loadTodos} />
    </div>
  );
}
