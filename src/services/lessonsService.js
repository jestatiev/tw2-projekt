import { http } from './http.js'

export const lessonsService = {
  listForCandidate: (candidateId) => http.get(`/candidates/${candidateId}/lessons`),
  create: (data) => http.post('/lessons', data),
  update: (id, data) => http.put(`/lessons/${id}`, data),
  setStatus: (id, status) => http.patch(`/lessons/${id}`, { status }),
  remove: (id) => http.delete(`/lessons/${id}`),
}
