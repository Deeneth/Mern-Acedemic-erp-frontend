import { useState, useEffect } from 'react';
import { coursesApi } from '../services/coursesApi';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    semester: '',
    department: ''
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await coursesApi.getCourses();
      setCourses(response.data);
      setError('');
    } catch (error) {
      setError('Failed to fetch courses');
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCourse = async () => {
    if (!formData.courseCode || !formData.courseName || !formData.semester || !formData.department) {
      alert('Please fill in all fields before adding a course.');
      return;
    }
    try {
      setSaving(true);
      await coursesApi.addCourse(formData);
      setFormData({ courseCode: '', courseName: '', semester: '', department: '' });
      fetchCourses();
      setError('');
    } catch (error) {
      setError('Failed to add course');
      console.error('Error adding course:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      await coursesApi.deleteCourse(courseId);
      fetchCourses();
      setError('');
    } catch (error) {
      setError('Failed to delete course');
      console.error('Error deleting course:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Courses</h2>
      
      {error && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '10px', borderRadius: '4px', marginBottom: '20px' }}>
          {error}
        </div>
      )}
      
      {/* Add Course Form */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3>Add New Course</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label>Course Code:</label>
            <input
              type="text"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          <div>
            <label>Course Name:</label>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          <div>
            <label>Semester:</label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select Semester</option>
              <option value="Fall 2024">Fall 2024</option>
              <option value="Spring 2024">Spring 2024</option>
              <option value="Summer 2024">Summer 2024</option>
            </select>
          </div>
          <div>
            <label>Department:</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
        </div>
        <button
          onClick={handleAddCourse}
          disabled={saving}
          style={{
            backgroundColor: saving ? '#95a5a6' : '#2c3e50',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: saving ? 'not-allowed' : 'pointer'
          }}
        >
          {saving ? 'Adding...' : 'Add Course'}
        </button>
      </div>

      {/* Courses Table */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
              <th style={{ padding: '15px', textAlign: 'left' }}>Course Code</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Course Name</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Semester</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Department</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>Loading...</td>
              </tr>
            ) : courses.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No courses found</td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr key={course._id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '15px' }}>{course.courseCode}</td>
                  <td style={{ padding: '15px' }}>{course.courseName}</td>
                  <td style={{ padding: '15px' }}>{course.semester}</td>
                  <td style={{ padding: '15px' }}>{course.department}</td>
                  <td>
                    <button
                      onClick={() => handleDeleteCourse(course._id)}
                      style={{
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        padding: '5px 10px',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;