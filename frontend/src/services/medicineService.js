import api from './api';

const medicineService = {
  getAll: (page = 0, size = 20, q = '') => {
    const params = new URLSearchParams({ page, size });
    if (q) params.append('q', q);
    return api.get(`/medicines?${params.toString()}`).then(res => res.data);
  },
  getById: (id) => api.get(`/medicines/${id}`).then(res => res.data),
  create: (data) => api.post('/medicines', data).then(res => res.data),
  update: (id, data) => api.put(`/medicines/${id}`, data).then(res => res.data),
  recordTransaction: (id, transactionType, quantity, reason) =>
    api.post(`/medicines/${id}/transactions`, { transactionType, quantity, reason }).then(res => res.data),
  getLowStock: () => api.get('/medicines/low-stock').then(res => res.data),
  getExpiring: () => api.get('/medicines/expiring').then(res => res.data),
};

export default medicineService;
