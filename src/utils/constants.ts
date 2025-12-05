export const CATEGORIES = [
  { value: 'Academic', label: 'Academic', color: '#1976d2' },
  { value: 'Events', label: 'Events', color: '#2e7d32' },
  { value: 'General', label: 'General', color: '#ed6c02' },
  { value: 'Emergency', label: 'Emergency', color: '#d32f2f' },
  { value: 'Departmental', label: 'Departmental', color: '#7b1fa2' },
];

export const PRIORITIES = [
  { value: 'low', label: 'Low', color: '#757575' },
  { value: 'medium', label: 'Medium', color: '#ff9800' },
  { value: 'high', label: 'High', color: '#f44336' },
];

export const API_BASE_URL = 'http://localhost:3001';

export const ROUTES = {
  HOME: '/',
  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT_DETAIL: '/announcements/:id',
  ADMIN: '/admin',
  ADMIN_CREATE: '/admin/create',
  ADMIN_EDIT: '/admin/edit/:id',
  FORUMS: '/forums',
  FORUM_DETAIL: '/forums/:id',
  CHATBOT: '/chatbot',
  LOGIN: '/login',
  PROFILE: '/profile',
};