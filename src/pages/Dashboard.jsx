import { useState, useEffect } from 'react';
import { dashboardApi } from '../services/dashboardApi';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { LoadingSpinner, ErrorMessage } from '../components/UIComponents';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    students: 0,
    faculty: 0,
    courses: 0,
    attendance: 0,
    grades: 0
  });
  const [chartData, setChartData] = useState({
    departments: [],
    attendance: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [statsRes, chartsRes] = await Promise.all([
        dashboardApi.getStats(),
        dashboardApi.getCharts()
      ]);
      setStats(statsRes.data);
      setChartData(chartsRes.data);
    } catch (error) {
      setError('Failed to load dashboard data. Please check your connection.');
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const barData = {
    labels: chartData.departments.map(d => d.name),
    datasets: [{
      label: 'Faculty per Department',
      data: chartData.departments.map(d => d.count),
      backgroundColor: '#3498db'
    }]
  };

  const pieData = {
    labels: chartData.attendance.map(a => a.status),
    datasets: [{
      data: chartData.attendance.map(a => a.count),
      backgroundColor: ['#2ecc71', '#e74c3c']
    }]
  };

  if (loading) {
    return (
      <div className="dashboard">
        <h1>Admin Dashboard</h1>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <h1>Admin Dashboard</h1>
        <ErrorMessage message={error} onRetry={fetchData} />
      </div>
    );
  }
  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Students</h3>
          <p className="card-number">{stats.students}</p>
        </div>
        <div className="card">
          <h3>Total Faculty</h3>
          <p className="card-number">{stats.faculty}</p>
        </div>
        <div className="card">
          <h3>Total Courses</h3>
          <p className="card-number">{stats.courses}</p>
        </div>
        <div className="card">
          <h3>Attendance Records</h3>
          <p className="card-number">{stats.attendance}</p>
        </div>
        <div className="card">
          <h3>Grade Records</h3>
          <p className="card-number">{stats.grades}</p>
        </div>
      </div>
      
      <div className="charts-section">
        <div className="chart-container">
          <h3>Faculty per Department</h3>
          <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
        <div className="chart-container">
          <h3>Attendance Overview</h3>
          <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;