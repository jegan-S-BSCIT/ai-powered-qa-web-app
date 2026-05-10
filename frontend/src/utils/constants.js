export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
};

export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/auth/signup',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  FILES: {
    UPLOAD: '/upload',
    LIST: '/files',
    GET: (id) => `/files/${id}`,
    DELETE: (id) => `/files/${id}`,
  },
  CHAT: {
    SEND: '/chat',
    HISTORY: '/chat/history',
  },
};