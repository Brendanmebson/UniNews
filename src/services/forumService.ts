import type { Forum, ForumReply } from '../types';
import db from '../../public/db.json';

let forums: Forum[] = db.forums || [];
let forumReplies: ForumReply[] = db.forumReplies || [];

export const forumService = {
  getAllForums: async (params?: { category?: string; campus?: string }) => {
    let result = [...forums];
    if (params?.category) result = result.filter(f => f.category === params.category);
    if (params?.campus) result = result.filter(f => f.campus === params.campus);
    return result;
  },

  getForumById: async (id: string) => forums.find(f => f.id === id) || null,

  createForum: async (forum: Partial<Forum>) => {
    const newForum: Forum = {
      id: (Math.random() * 1000000).toFixed(0),
      title: forum.title || 'Untitled',
      content: forum.content || '',
      author: forum.author!,
      category: forum.category || 'General',
      campus: forum.campus || 'main',
      createdAt: new Date().toISOString(),
      replies: 0,
      views: 0,
      tags: forum.tags || [],
    };
    forums.push(newForum);
    return newForum;
  },

  getReplies: async (forumId: string) => forumReplies.filter(r => r.forumId === forumId),

  createReply: async (reply: Partial<ForumReply>) => {
    const newReply: ForumReply = {
      id: (Math.random() * 1000000).toFixed(0),
      forumId: reply.forumId!,
      content: reply.content || '',
      author: reply.author!,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    forumReplies.push(newReply);

    // increment replies count
    const forum = forums.find(f => f.id === reply.forumId);
    if (forum) forum.replies += 1;

    return newReply;
  },
};
