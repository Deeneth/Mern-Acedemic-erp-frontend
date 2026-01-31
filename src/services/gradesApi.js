import api from './api';

export const gradesApi = {
  getGrades: () => api.get('/grades'),
  saveGrades: (gradeData) => api.post('/grades', gradeData)
};