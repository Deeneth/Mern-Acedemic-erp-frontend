import api from './api';

export const reportsApi = {
  getAttendanceByStudent: () => api.get('/reports/attendance/student'),
  getAttendanceBySubject: () => api.get('/reports/attendance/subject'),
  getGradesByStudent: () => api.get('/reports/grades/student')
};