import api from './api';

export const coursesApi = {
  getCourses: () => api.get('/courses'),
  addCourse: (courseData) => api.post('/courses', courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`)
};