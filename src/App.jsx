import { useState } from 'react';
import Layout from './components/common/Layout';
import Login from './pages/Login';
import './styles/global.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      {isLoggedIn ? <Layout onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}
    </div>
  );
}

export default App;
