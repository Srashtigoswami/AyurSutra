import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/patients', label: 'Patients', icon: '👥' },
    { path: '/assessments', label: 'Assessments', icon: '📋' },
    { path: '/treatment-plans', label: 'Treatment Plans', icon: '🌿' },
    { path: '/schedule', label: 'Therapy Schedule', icon: '📅' },
    { path: '/therapists', label: 'Therapists', icon: '🧘' },
    { path: '/medicines', label: 'Medicines', icon: '💊' },
    { path: '/follow-ups', label: 'Follow-ups', icon: '🔄' },
  ];

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
      />
      <aside className={`ayur-sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="sidebar-brand">
          <Link to="/" className="brand-link" onClick={onClose}>
            <span className="brand-logo">🌿</span>
            <div className="brand-text">
              <span className="brand-title">AyurSutra</span>
              <span className="brand-tagline">Panchakarma Center</span>
            </div>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group-title">MAIN NAVIGATION</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'is-active' : ''}`
              }
              onClick={onClose}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="system-pill">
            <span className="system-status-indicator" />
            <span>AyurSutra v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
