import { UserCore } from './user';

export interface TodoCore {
  title: string;
  description: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate: Date;
  userId: string;
  user: UserCore;
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}
