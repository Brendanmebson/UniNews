import api from './api';
import type { Forum, ForumReply } from '../types';

export const forumService = {
  getAllForums: async (params?: { category?: string; campus?: string }) => {
    const { data } = await api.get<Forum[]>('/forums', { params });
    return data;
  },

  getForumById: async (id: string) => {
    const { data } = await api.get<Forum>(`/forums/${id}`);
    return data;
  },

  createForum: async (forum: Partial<Forum>) => {
    const { data } = await api.post<Forum>('/forums', forum);
    return data;
  },

  getReplies: async (forumId: string) => {
    const { data } = await api.get<ForumReply[]>(`/forumReplies?forumId=${forumId}`);
    return data;
  },

  createReply: async (reply: Partial<ForumReply>) => {
    const { data } = await api.post<ForumReply>('/forumReplies', reply);
    return data;
  },
};