import { useState, useEffect } from 'react';
import { attendanceApi } from '../services/attendanceApi';
import { coursesApi } from '../services/coursesApi';
import { studentsApi } from '../services/studentsApi';
import { LoadingSpinner, EmptyState, ErrorMessage } from '../components/UIComponents';
import './Attendance.css';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    subject: '',
    hour: '',
    status: 'Present',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchStudents();
    fetchSubjects();
    fetchAttendance();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentsApi.getStudents();
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchSubjects = async () => {
    try {
      const response = await coursesApi.getCourses();
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await attendanceApi.getAttendance();
      setAttendance(response.data);
    } catch (error) {
      setError('Failed to load attendance records');
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'studentId') {
        const student = students.find(s => s._id === value);
        updated.studentName = student ? student.name : '';
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.studentId || !formData.subject || !formData.hour) {
      alert('Please fill all fields');
      return;
    }
    
    try {
      await attendanceApi.markAttendance(formData);
      setFormData({
        studentId: '',
        studentName: '',
        subject: '',
        hour: '',
        status: 'Present',
        date: new Date().toISOString().split('T')[0]
      });
      fetchAttendance();
      alert('Attendance marked successfully');
    } catch (error) {
      console.error('Error marking attendance:', error);
      alert('Failed to mark attendance');
    }
  };

  return (
    <div className="attendance">
      <h1>Attendance Management</h1>
      
      <form onSubmit={handleSubmit} className="attendance-form">
        <div className="form-grid">
          <div>
            <label>Student:</label>
            <select name="studentId" value={formData.studentId} onChange={handleInputChange} required>
              <option value="">Select Student</option>
              {students.map(student => (
                <option key={student._id} value={student._id}>{student.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label>Subject:</label>
            <select name="subject" value={formData.subject} onChange={handleInputChange} required>
              <option value="">Select Subject</option>
              {subjects.map(subject => (
                <option key={subject._id} value={subject.courseName}>{subject.courseName}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label>Hour:</label>
            <select name="hour" value={formData.hour} onChange={handleInputChange} required>
              <option value="">Select Hour</option>
              {[1,2,3,4,5,6,7].map(hour => (
                <option key={hour} value={hour}>Hour {hour}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label>Date:</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
          </div>
        </div>
        
        <div className="radio-group">
          <label>Status:</label>
          <label><input type="radio" name="status" value="Present" checked={formData.status === 'Present'} onChange={handleInputChange} /> Present</label>
          <label><input type="radio" name="status" value="Absent" checked={formData.status === 'Absent'} onChange={handleInputChange} /> Absent</label>
        </div>
        
        <button type="submit" className="submit-btn">Mark Attendance</button>
      </form>
      
      <div className="attendance-table">
        <h2>Attendance Records</h2>
        {error && <ErrorMessage message={error} onRetry={fetchAttendance} />}
        {!error && loading && <LoadingSpinner />}
        {!error && !loading && (
          attendance.length === 0 ? (
            <EmptyState 
              message="No attendance records found. Start by marking attendance above." 
              icon="📝" 
            />
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Hour</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map(record => (
                  <tr key={record._id}>
                    <td>{record.studentId}</td>
                    <td>{record.studentName}</td>
                    <td>{record.subject}</td>
                    <td>{new Date(record.date).toLocaleDateString()}</td>
                    <td>{record.hour}</td>
                    <td className={record.status.toLowerCase()}>{record.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}
      </div>
    </div>
  );
};

export default Attendance;