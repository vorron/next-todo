import { Suspense } from 'react';
import { ErrorBoundary } from 'next/dist/client/components/error-boundary';
import { TodoList } from '@/features/todo/ui/todo-list';
import { Button } from '@/shared/ui/button';
import Link from 'next/link';
import { TodoListSkeleton } from '@/shared/ui/skeletons';
import { getTodos } from '@/shared/api/todo-api';

export const dynamic = 'force-dynamic'; // Отключаем статическую генерацию

async function TodosContent() {
  try {
    const todos = await getTodos();

    const handleTodoUpdate = () => {};

    return <TodoList initialTodos={todos} onTodoUpdate={handleTodoUpdate} />;
  } catch (error) {
    console.log(error);

    // Можно обработать ошибку или пробросить для Error Boundary
    throw new Error('Failed to load todos');
  }
}

function TodosError() {
  return (
    <div className="text-center py-8">
      <div className="text-red-600 mb-2">Failed to load todos</div>
      <button onClick={() => window.location.reload()} className="btn btn-primary">
        Try Again
      </button>
    </div>
  );
}

export default function TodosPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Todos</h1>
        <Link href="/todos/create">
          <Button>Add New Todo</Button>
        </Link>
      </div>

      <ErrorBoundary errorComponent={TodosError}>
        <Suspense fallback={<TodoListSkeleton />}>
          <TodosContent />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
