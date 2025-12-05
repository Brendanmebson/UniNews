import api from './api';
import type { Announcement } from '../types';

export const announcementService = {
  getAll: async (params?: {
    category?: string;
    campus?: string;
    search?: string;
  }) => {
    const { data } = await api.get<Announcement[]>('/announcements', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<Announcement>(`/announcements/${id}`);
    return data;
  },

  create: async (announcement: Partial<Announcement>) => {
    const { data } = await api.post<Announcement>('/announcements', announcement);
    return data;
  },

  update: async (id: string, announcement: Partial<Announcement>) => {
    const { data } = await api.patch<Announcement>(`/announcements/${id}`, announcement);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/announcements/${id}`);
  },

  incrementViews: async (id: string, currentViews: number) => {
    const { data } = await api.patch<Announcement>(`/announcements/${id}`, {
      views: currentViews + 1,
    });
    return data;
  },

  addReaction: async (id: string, reactionType: 'helpful' | 'important', current: number) => {
    const { data } = await api.patch<Announcement>(`/announcements/${id}`, {
      reactions: {
        [reactionType]: current + 1,
      },
    });
    return data;
  },
};