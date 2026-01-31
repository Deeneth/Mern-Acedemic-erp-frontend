import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from '../../pages/Dashboard';
import Students from '../../pages/Students';
import Attendance from '../../pages/Attendance';
import Grades from '../../pages/Grades';
import Faculty from '../../pages/Faculty';
import Courses from '../../pages/Courses';
import Reports from '../../pages/Reports';

const Layout = ({ onLogout }) => {
  const [activePage, setActivePage] = useState('Dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'Students':
        return <Students />;
      case 'Dashboard':
        return <Dashboard />;
      case 'Attendance':
        return <Attendance />;
      case 'Grades':
        return <Grades />;
      case 'Faculty':
        return <Faculty />;
      case 'Courses':
        return <Courses />;
      case 'Reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div style={{ height: '100vh', overflow: 'hidden' }}>
      <Header onLogout={onLogout} />
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="content-enhanced" style={{
        marginLeft: '250px',
        marginTop: '60px',
        padding: '30px',
        height: 'calc(100vh - 60px)',
        overflow: 'auto',
        backgroundColor: '#f8f9fa'
      }}>
        {renderPage()}
      </main>
    </div>
  );
};

export default Layout;