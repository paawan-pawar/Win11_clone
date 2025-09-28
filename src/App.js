import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen/LoginScreen';
import Desktop from './components/Desktop/Desktop';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user was previously logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('windows11-user');
    const savedLogin = localStorage.getItem('windows11-loggedIn');
    
    if (savedUser && savedLogin === 'true') {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('windows11-user', JSON.stringify(userData));
    localStorage.setItem('windows11-loggedIn', 'true');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('windows11-user');
    localStorage.removeItem('windows11-loggedIn');
  };

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <div className="app">
      {isLoggedIn ? (
        <Desktop user={user} onLogout={handleLogout} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;