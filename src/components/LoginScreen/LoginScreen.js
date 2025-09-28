import React, { useState, useEffect } from 'react';
import './LoginScreen.css';

const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [time, setTime] = useState(new Date());

  // Default user credentials (in real app, this would be from a backend)
  const defaultUsers = [
    { username: 'admin', password: 'password123', name: 'Administrator', avatar: '👤' },
    { username: 'user', password: 'user123', name: 'Standard User', avatar: '😊' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = defaultUsers.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      onLogin(user);
    } else {
      setError('Invalid username or password');
    }
    setIsLoading(false);
  };

  const handleUserSelect = (user) => {
    setUsername(user.username);
  };

  return (
    <div className="login-screen">
      <div className="login-background"></div>
      
      <div className="login-container">
        <div className="login-header">
          <div className="windows-logo">󰖳</div>
          <h1>Windows 11</h1>
          <div className="login-time">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            <br />
            {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div className="login-users">
          {defaultUsers.map(user => (
            <div
              key={user.username}
              className={`user-card ${username === user.username ? 'selected' : ''}`}
              onClick={() => handleUserSelect(user)}
            >
              <div className="user-avatar">{user.avatar}</div>
              <div className="user-name">{user.name}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={isLoading} className="login-button">
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="login-footer">
          <div className="accessibility-options">Accessibility options</div>
          <div className="power-options">Power options</div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;