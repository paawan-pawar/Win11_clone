import React, { useState } from 'react';
import Taskbar from '../Taskbar/Taskbar';
import StartMenu from '../StartMenu/StartMenu';
import Window from '../Window/Window';
import './Desktop.css';

const Desktop = ({ user, onLogout }) => {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [openWindows, setOpenWindows] = useState([]);

  const openWindow = (app) => {
    setOpenWindows(prev => [...prev, {
      id: Date.now(),
      app,
      minimized: false,
      position: { x: 100 + (prev.length * 30), y: 100 + (prev.length * 30) }
    }]);
  };

  const closeWindow = (id) => {
    setOpenWindows(prev => prev.filter(window => window.id !== id));
  };

  const minimizeWindow = (id) => {
    setOpenWindows(prev => prev.map(window =>
      window.id === id ? { ...window, minimized: true } : window
    ));
  };

  const restoreWindow = (id) => {
    setOpenWindows(prev => prev.map(window =>
      window.id === id ? { ...window, minimized: false } : window
    ));
  };

  return (
    <div className="desktop">
      <div className="desktop-background"></div>
      
      {/* Desktop Icons */}
      <div className="desktop-icons">
        <div className="desktop-icon" onClick={() => openWindow({ id: 'explorer', title: 'File Explorer', icon: '📁' })}>
          <div className="icon">📁</div>
          <span>File Explorer</span>
        </div>
        <div className="desktop-icon" onClick={() => openWindow({ id: 'browser', title: 'Microsoft Edge', icon: '🌐' })}>
          <div className="icon">🌐</div>
          <span>Browser</span>
        </div>
      </div>

      {/* Open Windows */}
      {openWindows.map(window => (
        <Window
          key={window.id}
          window={window}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onRestore={restoreWindow}
        />
      ))}

      {/* Taskbar */}
      <Taskbar
        user={user}
        onLogout={onLogout}
        startMenuOpen={startMenuOpen}
        setStartMenuOpen={setStartMenuOpen}
        openWindows={openWindows}
        onRestoreWindow={restoreWindow}
      />

      {/* Start Menu */}
      {startMenuOpen && (
        <StartMenu
          onClose={() => setStartMenuOpen(false)}
          onOpenApp={openWindow}
          user={user}
        />
      )}
    </div>
  );
};

export default Desktop;