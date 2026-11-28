import api from './api';

const followUpService = {
  schedule: (data) => api.post('/follow-ups', data).then(res => res.data),
  getAll: (status, date, patientId) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (date) params.append('date', date);
    if (patientId) params.append('patientId', patientId);
    return api.get(`/follow-ups?${params.toString()}`).then(res => res.data);
  },
  getById: (id) => api.get(`/follow-ups/${id}`).then(res => res.data),
  complete: (id, completeData) => api.patch(`/follow-ups/${id}/complete`, completeData).then(res => res.data),
};

export default followUpService;
