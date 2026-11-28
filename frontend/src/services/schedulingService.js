import api from './api';

const schedulingService = {
  schedule: (data) => api.post('/sessions', data).then(res => res.data),
  getSessions: (date, roomId, therapistId) => {
    const params = new URLSearchParams();
    if (date) params.append('date', date);
    if (roomId) params.append('roomId', roomId);
    if (therapistId) params.append('therapistId', therapistId);
    return api.get(`/sessions?${params.toString()}`).then(res => res.data);
  },
  getSessionById: (id) => api.get(`/sessions/${id}`).then(res => res.data),
  updateStatus: (id, status, cancellationReason, notes) =>
    api.patch(`/sessions/${id}/status`, { status, cancellationReason, notes }).then(res => res.data),
  getRooms: () => api.get('/rooms').then(res => res.data),
  getTherapists: (date) => api.get(date ? `/therapists?date=${date}` : '/therapists').then(res => res.data),
};

export default schedulingService;
