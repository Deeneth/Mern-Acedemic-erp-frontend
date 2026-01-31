import { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }
    if (email === 'admin@erp.com' && password === 'admin123') {
      onLogin();
    } else {
      alert('Invalid credentials! Use: admin@erp.com / admin123');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1>Academic ERP Login</h1>
        <div className="test-credentials">
          <p><strong>Test Credentials:</strong></p>
          <p>Email: admin@erp.com</p>
          <p>Password: admin123</p>
        </div>
        <div className="input-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
        <div className="input-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>
        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;