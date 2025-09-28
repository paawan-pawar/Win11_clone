import React from 'react';
import './Taskbar.css';

const Taskbar = ({ user, onLogout, startMenuOpen, setStartMenuOpen, openWindows, onRestoreWindow }) => {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="taskbar">
      <div className="taskbar-left">
        <button
          className={`start-button ${startMenuOpen ? 'active' : ''}`}
          onClick={() => setStartMenuOpen(!startMenuOpen)}
        >
          🪟
        </button>

        <div className="taskbar-apps">
          {openWindows.filter(w => !w.minimized).map(window => (
            <div
              key={window.id}
              className="taskbar-app"
              onClick={() => onRestoreWindow(window.id)}
            >
              {window.app.icon} {window.app.title}
            </div>
          ))}
        </div>
      </div>

      <div className="taskbar-right">
        <div className="system-tray">
          <span>🔊</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
        
        <div className="time-display">
          {currentTime}
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">{user.avatar}</div>
          <div className="user-menu">
            <div className="user-info">
              <strong>{user.name}</strong>
              <span>{user.username}</span>
            </div>
            <button onClick={onLogout} className="logout-button">Sign out</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;