export type User = {
  id: string;
  name: string;
  role: "admin" | "user";
  email: string;
};

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
};
