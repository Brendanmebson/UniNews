import type { Announcement } from '../types';
import db from '../../public/db.json';

let announcements: Announcement[] = (db.announcements as unknown as Announcement[]) || [];

export const announcementService = {
  getAll: async (params?: { category?: string; campus?: string; search?: string }) => {
    let result = [...announcements];
    if (params?.category) result = result.filter(a => a.category === params.category);
    if (params?.campus) result = result.filter(a => a.campus === params.campus);
    if (params?.search) {
      const searchLower = params.search.toLowerCase();
      result = result.filter(a => a.title.toLowerCase().includes(searchLower) || a.content.toLowerCase().includes(searchLower));
    }
    return result;
  },

  getById: async (id: string) => announcements.find(a => a.id === id) || null,

  create: async (announcement: Partial<Announcement>) => {
    const newAnn: Announcement = {
      id: (Math.random() * 1000000).toFixed(0),
      title: announcement.title || 'Untitled',
      content: announcement.content || '',
      summary: announcement.summary || '',
      category: announcement.category || 'General',
      priority: announcement.priority || 'low',
      campus: announcement.campus || 'main',
      author: announcement.author!,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      reactions: { helpful: 0, important: 0 },
      tags: announcement.tags || [],
      attachments: announcement.attachments || [],
      isUrgent: announcement.isUrgent || false,
      isPinned: announcement.isPinned || false,
    };
    announcements.push(newAnn);
    return newAnn;
  },

  update: async (id: string, data: Partial<Announcement>) => {
    const idx = announcements.findIndex(a => a.id === id);
    if (idx === -1) throw new Error('Announcement not found');
    announcements[idx] = { ...announcements[idx], ...data, updatedAt: new Date().toISOString() };
    return announcements[idx];
  },

  delete: async (id: string) => {
    announcements = announcements.filter(a => a.id !== id);
  },

  incrementViews: async (id: string) => {
    const ann = announcements.find(a => a.id === id);
    if (!ann) throw new Error('Announcement not found');
    ann.views += 1;
    return ann;
  },

  addReaction: async (id: string, type: 'helpful' | 'important') => {
    const ann = announcements.find(a => a.id === id);
    if (!ann) throw new Error('Announcement not found');
    if (!ann.reactions[type]) ann.reactions[type] = 0;
    ann.reactions[type] += 1;
    return ann;
  },
};
