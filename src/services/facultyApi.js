import api from './api';

export const facultyApi = {
  // Get all faculty
  getFaculty: () => api.get('/faculty'),
  
  // Add new faculty
  addFaculty: (facultyData) => api.post('/faculty', facultyData),
  
  // Delete faculty
  deleteFaculty: (id) => api.delete(`/faculty/${id}`)
};