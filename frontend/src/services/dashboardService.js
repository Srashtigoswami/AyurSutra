import api from './api';

const dashboardService = {
  getSummary: () => api.get('/dashboard/summary').then(res => res.data),
  getLiveChambers: () => api.get('/dashboard/live-chambers').then(res => res.data),
};

export default dashboardService;
