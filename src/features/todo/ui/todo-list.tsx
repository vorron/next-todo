'use client';

import { Todo } from '@/entities/todo/types';
import { apiClient } from '@/shared/api/client';
import { Card } from '@/shared/ui/card';
import { useState } from 'react';

interface TodoListProps {
  initialTodos: Todo[];
  onTodoUpdate: () => void;
}

export function TodoList({ initialTodos, onTodoUpdate }: TodoListProps) {
  const [todos] = useState<Todo[]>(initialTodos);

  const handleToggleComplete = async (todoId: string, isCompleted: boolean) => {
    try {
      await apiClient.patch(`/todos/${todoId}`, { isCompleted });
      onTodoUpdate();
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDelete = async (todoId: string) => {
    try {
      await apiClient.delete(`/todos/${todoId}`);
      onTodoUpdate();
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  if (todos.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-500">No todos yet. Create your first one!</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <Card key={todo.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={(e) => handleToggleComplete(todo.id, e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <h3 className={`font-medium ${todo.isCompleted ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                  {todo.title}
                </h3>
                <p className="text-sm text-gray-500">{todo.description}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  todo.priority === 'high'
                    ? 'bg-red-100 text-red-800'
                    : todo.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-green-100 text-green-800'
                }`}
              >
                {todo.priority}
              </span>
              <button onClick={() => handleDelete(todo.id)} className="text-red-600 hover:text-red-800 text-sm">
                Delete
              </button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
