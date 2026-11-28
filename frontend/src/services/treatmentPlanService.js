import api from './api';

const treatmentPlanService = {
  create: (data) => api.post('/treatment-plans', data).then(res => res.data),
  getById: (id) => api.get(`/treatment-plans/${id}`).then(res => res.data),
  getByPatient: (patientId) => api.get(`/treatment-plans?patientId=${patientId}`).then(res => res.data),
  update: (id, data) => api.put(`/treatment-plans/${id}`, data).then(res => res.data),
  updateStatus: (id, status, notes) => api.patch(`/treatment-plans/${id}/status`, { status, notes }).then(res => res.data),
};

export default treatmentPlanService;
