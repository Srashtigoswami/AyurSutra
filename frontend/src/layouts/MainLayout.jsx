import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface antialiased font-body-md">
      <Navbar />
      <main className="w-full pt-16 flex-1 bg-background">
        <Outlet />
      </main>
      <footer className="w-full bg-surface-container-low border-t border-outline-variant/30 py-space-md px-margin text-center">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <p>© {new Date().getFullYear()} AyurSutra Clinical Sanctuary — Panchakarma Operating System. All medical protocols supervised by licensed Ayurvedic physicians.</p>
          <div className="flex items-center gap-space-md font-label-sm text-label-sm">
            <span className="text-secondary font-medium">AYUSH & NABH Compliant</span>
            <span>•</span>
            <span className="text-on-tertiary-container font-medium">Zero Unsupervised Actions</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
