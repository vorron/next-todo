export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// export interface UserCore {
//   email: string;
//   password: string;
//   username: string;
//   todos: TodoCore[];
// }
