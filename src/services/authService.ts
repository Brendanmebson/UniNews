import type { User } from '../types';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    const res = await fetch("/db.json");
    const json = await res.json();
    const users: User[] = json.users || [];

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error("Invalid credentials");

    localStorage.setItem("token", `fake-jwt-token-${user.id}`);
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: (): boolean => !!localStorage.getItem("token"),
};
