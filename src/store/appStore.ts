import { create } from 'zustand';

interface AppState {
  theme: 'light' | 'dark';
  selectedCampus: string;
  setTheme: (theme: 'light' | 'dark') => void;
  setSelectedCampus: (campus: string) => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  selectedCampus: localStorage.getItem('selectedCampus') || 'all',
  
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },
  
  setSelectedCampus: (campus) => {
    localStorage.setItem('selectedCampus', campus);
    set({ selectedCampus: campus });
  },
  
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return { theme: newTheme };
    }),
}));