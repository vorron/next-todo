import { TodoCore } from './todo';

export interface UserCore {
  email: string;
  password: string;
  username: string;
  todos: TodoCore[];
}
