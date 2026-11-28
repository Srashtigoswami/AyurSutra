import React from 'react';
import Button from './Button';
import './Modal.css';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidth = '560px',
}) {
  if (!isOpen) return null;

  return (
    <div className="ayur-modal-overlay" onClick={onClose}>
      <div
        className="ayur-modal-container"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ayur-modal-header">
          <h3 className="ayur-modal-title">{title}</h3>
          <button className="ayur-modal-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>
        <div className="ayur-modal-body">{children}</div>
        {footer && <div className="ayur-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
