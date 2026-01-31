import { useState, useEffect } from 'react';
import { gradesApi } from '../services/gradesApi';
import { studentsApi } from '../services/studentsApi';
import './Grades.css';

const Grades = () => {
  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState({});
  const [savedGrades, setSavedGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState({});

  useEffect(() => {
    fetchStudents();
    fetchGrades();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentsApi.getStudents();
      const studentsData = response.data;
      setStudents(studentsData);
      
      // Initialize grades object for each student
      const initialGrades = {};
      studentsData.forEach(student => {
        initialGrades[student._id] = { internal: '', external: '' };
      });
      setGrades(initialGrades);
    } catch (error) {
      setError('Failed to fetch students');
      console.error('Error fetching students:', error);
    }
  };

  const fetchGrades = async () => {
    try {
      setLoading(true);
      const response = await gradesApi.getGrades();
      setSavedGrades(response.data);
      setError('');
    } catch (error) {
      setError('Failed to fetch grades');
      console.error('Error fetching grades:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGradeChange = (studentId, type, value) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [type]: value
      }
    }));
  };

  const handleSaveGrades = async (studentId) => {
    const studentGrades = grades[studentId];
    if (!studentGrades.internal || !studentGrades.external) {
      alert('Please enter both internal and external grades before saving.');
      return;
    }
    
    const student = students.find(s => s._id === studentId);
    const gradeData = {
      studentId: student.studentId || student._id,
      studentName: student.name,
      internalMarks: parseInt(studentGrades.internal),
      externalMarks: parseInt(studentGrades.external)
    };
    
    try {
      setSaving(prev => ({ ...prev, [studentId]: true }));
      await gradesApi.saveGrades(gradeData);
      alert(`Grades saved for ${student.name}`);
      fetchGrades();
      setError('');
    } catch (error) {
      setError('Failed to save grades');
      console.error('Error saving grades:', error);
    } finally {
      setSaving(prev => ({ ...prev, [studentId]: false }));
    }
  };

  return (
    <div className="grades">
      <h1>Grades Management</h1>
      
      {error && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '10px', borderRadius: '4px', marginBottom: '20px' }}>
          {error}
        </div>
      )}
      
      <div className="grades-form">
        {students.map((student) => (
          <div key={student._id} className="student-grades">
            <div className="student-name">
              <strong>{student.name}</strong> ({student.studentId || student._id})
            </div>
            <div className="grade-inputs">
              <div className="input-group">
                <label>Internal Grades:</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={grades[student._id]?.internal || ''}
                  onChange={(e) => handleGradeChange(student._id, 'internal', e.target.value)}
                  placeholder="0-100"
                />
              </div>
              <div className="input-group">
                <label>External Grades:</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={grades[student._id]?.external || ''}
                  onChange={(e) => handleGradeChange(student._id, 'external', e.target.value)}
                  placeholder="0-100"
                />
              </div>
              <button 
                className="save-btn"
                onClick={() => handleSaveGrades(student._id)}
                disabled={saving[student._id]}
                style={{
                  backgroundColor: saving[student._id] ? '#95a5a6' : '#2c3e50',
                  cursor: saving[student._id] ? 'not-allowed' : 'pointer'
                }}
              >
                {saving[student._id] ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Grades Table */}
      <div className="grades-table-section">
        <h2>Saved Grades</h2>
        {loading ? (
          <div>Loading grades...</div>
        ) : (
          <table className="grades-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Internal Marks</th>
                <th>External Marks</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {savedGrades.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center' }}>No grades saved yet</td>
                </tr>
              ) : (
                savedGrades.map((grade) => (
                  <tr key={grade._id}>
                    <td>{grade.studentId}</td>
                    <td>{grade.studentName}</td>
                    <td>{grade.internalMarks}</td>
                    <td>{grade.externalMarks}</td>
                    <td>{grade.internalMarks + grade.externalMarks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Grades;