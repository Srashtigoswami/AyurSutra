import React from 'react';
import Button from './Button';

export default function EmptyState({
  icon = '🍃',
  title = 'No records found',
  description = 'There are no items to display at this time.',
  actionText,
  onAction,
}) {
  return (
    <div style={{
      textAlign: 'center',
      padding: 'var(--space-10) var(--space-4)',
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--radius-lg)',
      border: '1px dashed var(--color-border)',
      maxWidth: '500px',
      margin: 'var(--space-6) auto'
    }}>
      <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>{icon}</div>
      <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-2)' }}>{title}</h3>
      <p style={{
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--font-size-base)',
        marginBottom: actionText ? 'var(--space-6)' : 0
      }}>
        {description}
      </p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}
