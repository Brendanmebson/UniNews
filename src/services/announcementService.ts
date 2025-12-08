import type { Announcement } from '../types';

export const announcementService = {
  getAll: async (params?: { category?: string; campus?: string; search?: string }) => {
    const res = await fetch("/db.json");
    const json = await res.json();
    let announcements: Announcement[] = json.announcements || [];

    if (params?.category) announcements = announcements.filter(a => a.category === params.category);
    if (params?.campus) announcements = announcements.filter(a => a.campus === params.campus);
    if (params?.search) {
      const searchLower = params.search.toLowerCase();
      announcements = announcements.filter(a => a.title.toLowerCase().includes(searchLower));
    }

    return announcements;
  },

  getById: async (id: string) => {
    const res = await fetch("/db.json");
    const json = await res.json();
    return (json.announcements || []).find((a: Announcement) => a.id === id) || null;
  }
};
