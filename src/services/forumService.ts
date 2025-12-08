import type { Forum, ForumReply } from '../types';

export const forumService = {
  getAllForums: async (params?: { category?: string; campus?: string }) => {
    const res = await fetch("/db.json");
    const json = await res.json();
    let forums: Forum[] = json.forums || [];

    if (params?.category) forums = forums.filter(f => f.category === params.category);
    if (params?.campus) forums = forums.filter(f => f.campus === params.campus);

    return forums;
  },

  getForumById: async (id: string) => {
    const res = await fetch("/db.json");
    const json = await res.json();
    return (json.forums || []).find((f: Forum) => f.id === id) || null;
  },

  getReplies: async (forumId: string) => {
    const res = await fetch("/db.json");
    const json = await res.json();
    return (json.forumReplies || []).filter((r: ForumReply) => r.forumId === forumId);
  }
};
