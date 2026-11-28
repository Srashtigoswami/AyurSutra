import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

export default function PlaceholderModulePage({
  title,
  subtitle,
  icon,
  phase = 'Phase 3',
  description,
  features = [],
}) {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{icon} {title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </div>

      <Card>
        <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 'var(--space-3)' }}>{icon}</div>
          <span style={{
            fontSize: 'var(--font-size-xs)',
            fontWeight: 700,
            color: 'var(--color-secondary-dark)',
            backgroundColor: 'var(--color-secondary-light)',
            padding: '4px 12px',
            borderRadius: 'var(--radius-full)',
            letterSpacing: '0.5px'
          }}>
            SCHEDULED FOR {phase.toUpperCase()}
          </span>
          <h2 style={{ fontSize: 'var(--font-size-xl)', marginTop: 'var(--space-4)', marginBottom: 'var(--space-2)' }}>
            {title} Module
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto var(--space-6) auto' }}>
            {description}
          </p>

          {features.length > 0 && (
            <div style={{
              maxWidth: '500px',
              margin: '0 auto var(--space-6) auto',
              textAlign: 'left',
              backgroundColor: 'var(--color-bg)',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)'
            }}>
              <strong style={{ display: 'block', marginBottom: 'var(--space-2)', fontSize: 'var(--font-size-sm)' }}>
                Upcoming Module Features:
              </strong>
              <ul style={{ paddingLeft: 'var(--space-4)', margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text)' }}>
                {features.map((f, i) => (
                  <li key={i} style={{ marginBottom: '6px' }}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          <Link to="/patients">
            <Button variant="primary">Manage Patients Directory</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
