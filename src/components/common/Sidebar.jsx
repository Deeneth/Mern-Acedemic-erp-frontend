const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    'Dashboard',
    'Students',
    'Attendance',
    'Faculty',
    'Courses',
    'Grades',
    'Reports'
  ];

  const handleItemClick = (item) => {
    setActivePage(item);
  };

  return (
    <aside style={{
      width: '250px',
      height: '100vh',
      backgroundColor: '#34495e',
      color: 'white',
      position: 'fixed',
      top: '60px',
      left: 0,
      paddingTop: '20px',
      boxShadow: '2px 0 4px rgba(0,0,0,0.1)'
    }}>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {menuItems.map((item, index) => (
            <li key={index} 
                style={{
                  padding: '15px 20px',
                  borderBottom: '1px solid #2c3e50',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backgroundColor: activePage === item ? '#2c3e50' : 'transparent',
                  borderLeft: activePage === item ? '4px solid #3498db' : '4px solid transparent',
                  fontWeight: activePage === item ? '600' : '400',
                  paddingLeft: activePage === item ? '16px' : '20px'
                }}
                onClick={() => handleItemClick(item)}
                onMouseEnter={(e) => {
                  if (activePage !== item) {
                    e.target.style.backgroundColor = '#2c3e50';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activePage !== item) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}>
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;