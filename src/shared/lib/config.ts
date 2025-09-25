export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
export const APP_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  TODOS: "/todos",
  TODO_CREATE: "/todos/create",
  TODO_EDIT: "/todos/edit",
} as const;
