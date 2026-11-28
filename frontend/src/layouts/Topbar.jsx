import React from 'react';
import './Topbar.css';

export default function Topbar({ onMenuToggle }) {
  return (
    <header className="ayur-topbar">
      <div className="topbar-left">
        <button
          className="topbar-menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <div className="topbar-greeting">
          <span className="greeting-text">Welcome to <strong>AyurSutra</strong></span>
          <span className="center-tag">Panchakarma Management Portal</span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="user-badge">
          <div className="user-avatar">AS</div>
          <div className="user-meta">
            <span className="user-name">Administrator</span>
            <span className="user-role">ADMIN</span>
          </div>
        </div>
      </div>
    </header>
  );
}
