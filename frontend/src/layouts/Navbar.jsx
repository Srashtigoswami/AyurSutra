import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const navLinks = [
    { path: '/', label: 'Public Portal', icon: 'home' },
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/patients', label: 'Patients', icon: 'groups' },
    { path: '/assessments', label: 'Assessments', icon: 'clinical_notes' },
    { path: '/treatment-plans', label: 'Treatment Plans', icon: 'prescriptions' },
    { path: '/schedule', label: 'Calendar', icon: 'calendar_month' },
    { path: '/therapists', label: 'Therapists', icon: 'self_improvement' },
    { path: '/medicines', label: 'Dispensary', icon: 'medication' },
    { path: '/follow-ups', label: 'Follow-up', icon: 'update' },
  ];

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/patients?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary-container shadow-[0_2px_8px_rgba(36,51,38,0.12)]">
      <div className="w-full px-margin h-16 flex items-center justify-between gap-gutter">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-space-lg">
          <Link to="/" className="flex items-center gap-space-sm text-decoration-none">
            <div className="w-8 h-8 rounded-lg bg-surface-container-lowest/10 flex items-center justify-center text-surface">
              <span className="material-symbols-outlined text-[24px] text-surface">spa</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm text-surface font-semibold tracking-tight leading-none">
                AyurSutra
              </span>
              <span className="font-label-sm text-label-sm text-on-tertiary-container tracking-wider uppercase mt-space-xs font-semibold">
                Clinical Sanctuary
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-space-xs">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-space-sm py-space-xs rounded-lg transition-colors flex items-center gap-1 font-label-md text-label-md ${
                    isActive
                      ? 'bg-surface-container-lowest/15 text-surface font-semibold shadow-sm'
                      : 'text-on-primary-container hover:text-surface hover:bg-surface-container-lowest/10'
                  }`
                }
              >
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Search, Notifications & Profile */}
        <div className="flex items-center gap-space-md">
          {/* Quick Search Bar */}
          <div className="relative hidden md:flex items-center">
            <div className="flex items-center bg-surface-container-lowest/10 hover:bg-surface-container-lowest/15 rounded-lg px-space-sm py-space-xs gap-space-xs cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-on-primary-container text-[18px]">search</span>
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                className="bg-transparent border-none outline-none font-body-sm text-body-sm text-surface placeholder:text-on-primary-container w-28 lg:w-36"
              />
              <span className="font-label-sm text-label-sm bg-surface-container-lowest/20 text-surface px-space-xs py-0.5 rounded ml-space-sm">
                ↵
              </span>
            </div>
          </div>

          <div className="flex items-center gap-space-xs">
            {/* Notification Bell */}
            <button
              className="w-9 h-9 flex items-center justify-center rounded-lg text-on-primary-container hover:text-surface hover:bg-surface-container-lowest/10 transition-colors relative"
              type="button"
              title="Notifications"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
            </button>

            {/* Profile Pill / Clinical Login */}
            <Link to="/login" title="Clinical Workstation Switcher / Sign Out" className="flex items-center gap-space-sm pl-space-sm hover:opacity-90 transition-opacity">
              <div className="flex flex-col text-right hidden sm:flex">
                <span className="font-label-lg text-label-lg text-surface leading-tight">Dr. Vaidya</span>
                <span className="font-label-sm text-label-sm text-on-tertiary-container leading-none">Physician • Admin</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-bold text-xs ring-2 ring-on-tertiary-container/30">
                DV
              </div>
            </Link>

            {/* Hamburger Button for Mobile */}
            <button
              className="xl:hidden w-9 h-9 flex items-center justify-center rounded-lg text-surface hover:bg-surface-container-lowest/10 transition-colors ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className="material-symbols-outlined text-[24px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Gold Border Highlight Strip */}
      <div className="w-full h-[2px] bg-on-tertiary-container/70"></div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-primary-container border-b border-outline-variant/20 px-margin py-space-md shadow-lg animate-fade-in">
          <nav className="flex flex-col gap-space-xs">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-space-md py-2.5 rounded-lg flex items-center gap-space-sm font-label-md text-label-md transition-colors ${
                    isActive
                      ? 'bg-surface-container-lowest/15 text-surface font-semibold'
                      : 'text-on-primary-container hover:text-surface hover:bg-surface-container-lowest/10'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
