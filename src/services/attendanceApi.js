import api from './api';

export const attendanceApi = {
  markAttendance: (attendanceData) => api.post('/attendance', attendanceData),
  getAttendance: () => api.get('/attendance'),
  getStudentAttendance: (studentId) => api.get(`/attendance/student/${studentId}`)
};