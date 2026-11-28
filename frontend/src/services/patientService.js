import api from './api';

const patientService = {
  getAll: (page = 0, size = 20) =>
    api.get(`/patients?page=${page}&size=${size}`).then(res => res.data),

  getById: (id) =>
    api.get(`/patients/${id}`).then(res => res.data),

  search: (query, page = 0, size = 20) =>
    api.get(`/patients/search?q=${encodeURIComponent(query)}&page=${page}&size=${size}`).then(res => res.data),

  create: (data) =>
    api.post('/patients', data).then(res => res.data),

  update: (id, data) =>
    api.put(`/patients/${id}`, data).then(res => res.data),

  delete: (id) =>
    api.delete(`/patients/${id}`).then(res => res.data),
};

export default patientService;
