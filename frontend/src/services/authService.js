import api from './api';

const authService = {
  login: async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    if (res.data && res.data.data) {
      const { token, ...userData } = res.data.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      return res.data.data;
    }
    return null;
  },

  getCurrentUser: async () => {
    try {
      const res = await api.get('/auth/me');
      return res.data?.data;
    } catch {
      const cached = localStorage.getItem('user');
      return cached ? JSON.parse(cached) : null;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore logout network errors
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  getUser: () => {
    const cached = localStorage.getItem('user');
    return cached ? JSON.parse(cached) : null;
  },
};

export default authService;
