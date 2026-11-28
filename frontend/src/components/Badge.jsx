import React from 'react';
import './Badge.css';

export default function Badge({ children, variant = 'default', size = 'md', className = '' }) {
  // variant: default | success | warning | danger | info | primary
  return (
    <span className={`ayur-badge badge-${variant} badge-sz-${size} ${className}`}>
      {children}
    </span>
  );
}
