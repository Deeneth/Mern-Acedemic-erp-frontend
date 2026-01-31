import { useState, useEffect } from 'react';
import { reportsApi } from '../services/reportsApi';
import { LoadingSpinner, EmptyState, ErrorMessage } from '../components/UIComponents';
import './Reports.css';

const Reports = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [gradesData, setGradesData] = useState([]);
  const [reportType, setReportType] = useState('attendance-student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, [reportType]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');
      if (reportType === 'attendance-student') {
        const response = await reportsApi.getAttendanceByStudent();
        setAttendanceData(response.data);
      } else if (reportType === 'attendance-subject') {
        const response = await reportsApi.getAttendanceBySubject();
        setAttendanceData(response.data);
      } else if (reportType === 'grades-student') {
        const response = await reportsApi.getGradesByStudent();
        setGradesData(response.data);
      }
    } catch (error) {
      setError('Failed to load report data. Please try again.');
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reports">
      <h2>Reports</h2>
      
      <div className="filter-card">
        <label>Select Report:</label>
        <select 
          value={reportType} 
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="attendance-student">Attendance by Student</option>
          <option value="attendance-subject">Attendance by Subject</option>
          <option value="grades-student">Grades by Student</option>
        </select>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchReports} />}
      {!error && loading && <LoadingSpinner />}
      {!error && !loading && (
        <div className="report-table-card">
          {reportType.startsWith('attendance') && (
            <>
              <h3>
                {reportType === 'attendance-student' ? 'Attendance Summary by Student' : 'Attendance Summary by Subject'}
              </h3>
              <table>
                <thead>
                  <tr>
                    {reportType === 'attendance-student' ? (
                      <>
                        <th>Student ID</th>
                        <th>Student Name</th>
                      </>
                    ) : (
                      <th>Subject</th>
                    )}
                    <th>Total Classes</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Attendance %</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.length === 0 ? (
                    <tr><td colSpan="6"><EmptyState message="No attendance data available" icon="📊" /></td></tr>
                  ) : (
                    attendanceData.map((record, index) => (
                      <tr key={index}>
                        {reportType === 'attendance-student' ? (
                          <>
                            <td>{record.studentId}</td>
                            <td>{record.studentName}</td>
                          </>
                        ) : (
                          <td>{record.subject}</td>
                        )}
                        <td className="number">{record.totalClasses}</td>
                        <td className="number present">{record.present}</td>
                        <td className="number absent">{record.absent}</td>
                        <td className="number percentage">{record.attendancePercentage}%</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </>
          )}
          
          {reportType === 'grades-student' && (
            <>
              <h3>Grades Summary by Student</h3>
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Total Subjects</th>
                    <th>Total Marks</th>
                    <th>Avg Internal</th>
                    <th>Avg External</th>
                    <th>Overall Average</th>
                  </tr>
                </thead>
                <tbody>
                  {gradesData.length === 0 ? (
                    <tr><td colSpan="7"><EmptyState message="No grades data available" icon="📈" /></td></tr>
                  ) : (
                    gradesData.map((record, index) => (
                      <tr key={index}>
                        <td>{record.studentId}</td>
                        <td>{record.studentName}</td>
                        <td className="number">{record.totalSubjects}</td>
                        <td className="number highlight">{record.totalMarks}</td>
                        <td className="number">{record.avgInternal}</td>
                        <td className="number">{record.avgExternal}</td>
                        <td className="number highlight">{record.overallAverage}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Reports;