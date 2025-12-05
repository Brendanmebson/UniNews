export interface Announcement {
  id: string;
  title: string;
  content: string;
  summary: string;
  category: Category;
  priority: Priority;
  campus: string;
  author: Author;
  createdAt: string;
  updatedAt: string;
  views: number;
  reactions: Reactions;
  tags: string[];
  attachments: Attachment[];
  isUrgent: boolean;
  isPinned: boolean;
}

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface Reactions {
  helpful: number;
  important: number;
}

export interface Attachment {
  name: string;
  url: string;
}

export type Category = 'Academic' | 'Events' | 'General' | 'Emergency' | 'Departmental';
export type Priority = 'low' | 'medium' | 'high';

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'admin' | 'student' | 'faculty';
  campus: string;
  avatar: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  categories: Category[];
}

export interface Campus {
  id: string;
  name: string;
  location: string;
  color: string;
}

export interface Forum {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  category: string;
  campus: string;
  createdAt: string;
  replies: number;
  views: number;
  tags: string[];
}

export interface ForumReply {
  id: string;
  forumId: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  createdAt: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}