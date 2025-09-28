import React, { useState } from 'react';
import './Window.css';

const Window = ({ window, onClose, onMinimize, onRestore }) => {
  const [position, setPosition] = useState(window.position);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    if (e.target.className === 'window-title-bar') {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  if (window.minimized) return null;

  const renderWindowContent = () => {
    switch (window.app.id) {
      case 'explorer':
        return (
          <div className="window-content">
            <div className="explorer-sidebar">
              <div>Quick access</div>
              <div>Desktop</div>
              <div>Documents</div>
              <div>Pictures</div>
            </div>
            <div className="explorer-content">
              <h3>This PC</h3>
              <div className="files-grid">
                <div className="file-item">📁 Desktop</div>
                <div className="file-item">📁 Documents</div>
                <div className="file-item">📁 Downloads</div>
                <div className="file-item">📁 Pictures</div>
              </div>
            </div>
          </div>
        );
      
      case 'browser':
        return (
          <div className="window-content">
            <div className="browser-url-bar">
              <input type="text" placeholder="Search or enter address" defaultValue="https://www.microsoft.com" />
            </div>
            <div className="browser-content">
              <h3>Microsoft Edge</h3>
              <p>Welcome to Microsoft Edge</p>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="window-content">
            <h3>Welcome to {window.app.title}</h3>
            <p>This is a sample application window.</p>
          </div>
        );
    }
  };

  return (
    <div
      className="window"
      style={{
        left: position.x,
        top: position.y,
        zIndex: 100 + window.id
      }}
    >
      <div className="window-title-bar" onMouseDown={handleMouseDown}>
        <div className="window-title">
          {window.app.icon} {window.app.title}
        </div>
        <div className="window-controls">
          <button onClick={() => onMinimize(window.id)}>−</button>
          <button onClick={() => onClose(window.id)}>×</button>
        </div>
      </div>
      
      {renderWindowContent()}
    </div>
  );
};

export default Window;