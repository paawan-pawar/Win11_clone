import React from 'react';
import './StartMenu.css';

const StartMenu = ({ onClose, onOpenApp, user }) => {
  const apps = [
    { id: 'explorer', title: 'File Explorer', icon: '📁', color: '#0078d4' },
    { id: 'browser', title: 'Microsoft Edge', icon: '🌐', color: '#0078d4' },
    { id: 'store', title: 'Microsoft Store', icon: '🛒', color: '#0078d4' },
    { id: 'settings', title: 'Settings', icon: '⚙️', color: '#0078d4' },
    { id: 'calculator', title: 'Calculator', icon: '🧮', color: '#0078d4' },
    { id: 'notepad', title: 'Notepad', icon: '📝', color: '#0078d4' }
  ];

  const pinnedApps = apps.slice(0, 6);

  return (
    <div className="start-menu-overlay" onClick={onClose}>
      <div className="start-menu" onClick={e => e.stopPropagation()}>
        <div className="start-menu-header">
          <div className="user-info">
            <div className="user-avatar-large">{user.avatar}</div>
            <div>
              <div className="user-name">{user.name}</div>
              <div className="user-email">{user.username}@windows.com</div>
            </div>
          </div>
        </div>

        <div className="start-menu-content">
          <div className="pinned-apps">
            <h3>Pinned</h3>
            <div className="apps-grid">
              {pinnedApps.map(app => (
                <div
                  key={app.id}
                  className="app-tile"
                  style={{ '--app-color': app.color }}
                  onClick={() => onOpenApp(app)}
                >
                  <div className="app-icon">{app.icon}</div>
                  <span className="app-title">{app.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="recommended-section">
            <h3>Recommended</h3>
            <div className="recommended-items">
              <div className="recommended-item">📄 document.txt</div>
              <div className="recommended-item">🖼️ image.jpg</div>
              <div className="recommended-item">📊 presentation.pptx</div>
            </div>
          </div>
        </div>

        <div className="start-menu-footer">
          <div className="power-options">
            <button>🔌</button>
            <button>🔒</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartMenu;