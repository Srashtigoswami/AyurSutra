import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div style={{ maxWidth: '500px', margin: 'var(--space-12) auto', textAlign: 'center' }}>
      <Card>
        <div style={{ padding: 'var(--space-8)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 'var(--space-3)' }}>🌿 404</div>
          <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-2)' }}>Page Not Found</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
            The requested page does not exist or has been relocated within the AyurSutra system.
          </p>
          <Link to="/">
            <Button variant="primary">Return to Dashboard</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
