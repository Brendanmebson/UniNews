import api from './api';
import type { User } from '../types';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    const { data } = await api.get<User[]>(`/users?email=${email}&password=${password}`);
    
    if (data.length === 0) {
      throw new Error('Invalid credentials');
    }
    
    const user = data[0];
    // In production, use real JWT tokens
    localStorage.setItem('token', `fake-jwt-token-${user.id}`);
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
};