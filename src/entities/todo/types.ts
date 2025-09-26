import { TodoCore } from '@/shared/monorepo/todo';

export interface Todo extends TodoCore {
  id: string;
}

export type CreateTodoDto = Pick<TodoCore, 'title' | 'description' | 'priority' | 'dueDate'>;

export type UpdateTodoDto = Partial<Pick<TodoCore, 'title' | 'description' | 'priority' | 'dueDate' | 'isCompleted'>>;
