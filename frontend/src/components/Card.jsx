import React from 'react';
import './Card.css';

export default function Card({ children, title, subtitle, action, className = '', footer }) {
  return (
    <div className={`ayur-card ${className}`}>
      {(title || action) && (
        <div className="ayur-card-header">
          <div>
            {title && <h3 className="ayur-card-title">{title}</h3>}
            {subtitle && <p className="ayur-card-subtitle">{subtitle}</p>}
          </div>
          {action && <div className="ayur-card-action">{action}</div>}
        </div>
      )}
      <div className="ayur-card-body">{children}</div>
      {footer && <div className="ayur-card-footer">{footer}</div>}
    </div>
  );
}
