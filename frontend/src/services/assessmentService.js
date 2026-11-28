import api from './api';

const assessmentService = {
  create: (data) => api.post('/assessments', data).then(res => res.data),
  getById: (id) => api.get(`/assessments/${id}`).then(res => res.data),
  getByPatient: (patientId) => api.get(`/assessments?patientId=${patientId}`).then(res => res.data),
  update: (id, data) => api.put(`/assessments/${id}`, data).then(res => res.data),
  sign: (id) => api.patch(`/assessments/${id}/sign`).then(res => res.data),
};

export default assessmentService;
