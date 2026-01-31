import api from './api';

export const studentsApi = {
  getStudents: () => api.get('/students'),
  addStudent: (studentData) => api.post('/students', studentData),
  deleteStudent: (id) => api.delete(`/students/${id}`)
};