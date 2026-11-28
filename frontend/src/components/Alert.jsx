import React from 'react';
import './Alert.css';

export default function Alert({ type = 'info', message, details, onClose, className = '' }) {
  if (!message) return null;

  return (
    <div className={`ayur-alert alert-${type} ${className}`}>
      <div className="alert-content">
        <strong className="alert-message">{message}</strong>
        {details && <div className="alert-details">{details}</div>}
      </div>
      {onClose && (
        <button type="button" className="alert-close" onClick={onClose} aria-label="Close alert">
          &times;
        </button>
      )}
    </div>
  );
}
