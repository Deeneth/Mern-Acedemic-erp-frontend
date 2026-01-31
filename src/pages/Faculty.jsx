import { useState, useEffect } from 'react';
import { facultyApi } from '../services/facultyApi';
import './Faculty.css';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    facultyId: '',
    name: '',
    department: '',
    subject: ''
  });

  // Fetch faculty on component mount
  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const response = await facultyApi.getFaculty();
      setFaculty(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch faculty');
      console.error('Error fetching faculty:', err);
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

  const handleAddFaculty = async () => {
    if (!formData.facultyId || !formData.name || !formData.department || !formData.subject) {
      alert('Please fill in all fields before adding faculty.');
      return;
    }
    
    try {
      setSaving(true);
      await facultyApi.addFaculty(formData);
      setFormData({ facultyId: '', name: '', department: '', subject: '' });
      fetchFaculty(); // Refresh the list
      setError('');
    } catch (err) {
      setError('Failed to add faculty');
      console.error('Error adding faculty:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFaculty = async (facultyId) => {
    if (!window.confirm('Are you sure you want to delete this faculty member?')) {
      return;
    }
    
    try {
      await facultyApi.deleteFaculty(facultyId);
      fetchFaculty(); // Refresh the list
      setError('');
    } catch (err) {
      setError('Failed to delete faculty');
      console.error('Error deleting faculty:', err);
    }
  };

  return (
    <div className="faculty">
      <h1>Faculty</h1>
      
      {error && (
        <div style={{ color: 'red', marginBottom: '15px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '4px' }}>
          {error}
        </div>
      )}
      
      {/* Add Faculty Form */}
      <div className="form-section">
        <h3>Add New Faculty</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label>Faculty ID:</label>
            <input
              type="text"
              name="facultyId"
              value={formData.facultyId}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          <div>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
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
          <div>
            <label>Subject:</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
        </div>
        <button
          onClick={handleAddFaculty}
          disabled={saving}
          className="btn btn-primary"
          style={{
            backgroundColor: saving ? '#95a5a6' : undefined,
            cursor: saving ? 'not-allowed' : 'pointer'
          }}
        >
          {saving ? 'Adding...' : 'Add Faculty'}
        </button>
      </div>

      {/* Faculty Table */}
      <div className="table-section">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading faculty...</div>
        ) : (
          <table className="faculty-table">
            <thead>
              <tr>
                <th>Faculty ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Subject</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {faculty.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No faculty found</td>
                </tr>
              ) : (
                faculty.map((member) => (
                  <tr key={member._id}>
                    <td>{member.facultyId}</td>
                    <td>{member.name}</td>
                    <td>{member.department}</td>
                    <td>{member.subject}</td>
                    <td>
                      <button
                        onClick={() => handleDeleteFaculty(member._id)}
                        className="btn btn-delete"
                      >
                        Delete
                      </button>
                    </td>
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

export default Faculty;