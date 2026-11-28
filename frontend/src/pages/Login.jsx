import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

const ROLE_CONFIGS = {
  vaidya: {
    label: 'Physician',
    sublabel: '(Vaidya)',
    icon: 'stethoscope',
    badgeText: 'Medical Practitioner',
    badgeIcon: 'verified',
    defaultEmail: 'vaidya.ramdas@ayursutra.health',
  },
  admission: {
    label: 'Reception',
    sublabel: 'Front Desk',
    icon: 'desktop_windows',
    badgeText: 'Front Desk Ops',
    badgeIcon: 'desk',
    defaultEmail: 'desk.admissions@ayursutra.health',
  },
  therapist: {
    label: 'Therapist',
    sublabel: 'Panchakarma',
    icon: 'healing',
    badgeText: 'Panchakarma Suite',
    badgeIcon: 'spa',
    defaultEmail: 'therapist.ananya@ayursutra.health',
  },
  admin: {
    label: 'System',
    sublabel: 'Administrator',
    icon: 'shield_person',
    badgeText: 'Hospital SysAdmin',
    badgeIcon: 'admin_panel_settings',
    defaultEmail: 'admin.ayursutra@ayursutra.health',
  },
};

export default function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('vaidya');
  const [email, setEmail] = useState(ROLE_CONFIGS.vaidya.defaultEmail);
  const [password, setPassword] = useState('Panchakarma!2024');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
    setEmail(ROLE_CONFIGS[roleKey].defaultEmail);
    setAuthError(null);
  };

  const getPasswordStrength = () => {
    if (!password || password.length < 5) return { label: 'Weak', color: 'bg-error', textClass: 'text-error', score: 1 };
    if (password.length < 9) return { label: 'Moderate', color: 'bg-on-tertiary-container', textClass: 'text-on-tertiary-container', score: 2 };
    return { label: 'AYUSH Secure (High)', color: 'bg-secondary', textClass: 'text-secondary', score: 3 };
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(null);
    try {
      await authService.login(email, password);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 401) {
        setAuthError(err.response?.data?.message || 'Invalid clinical credentials.');
      } else {
        console.warn('Backend unavailable, proceeding in offline demo mode:', err);
        localStorage.setItem('user', JSON.stringify({
          role: selectedRole.toUpperCase(),
          email: email,
          fullName: currentRole.label,
        }));
        navigate('/dashboard');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const currentRole = ROLE_CONFIGS[selectedRole];

  return (
    <div className="relative w-full min-h-screen bg-background flex items-center justify-center py-space-xl px-4 md:px-margin overflow-hidden">
      {/* Ambient Organic Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl"></div>
        <div className="absolute -bottom-36 -right-24 w-[30rem] h-[30rem] rounded-full bg-tertiary-fixed/35 blur-3xl"></div>
        
        {/* Ayurvedic Geometric Leaf Backdrop Motif */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[980px] h-[980px] text-surface-container-highest/50 opacity-40"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.35"
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="42" strokeDasharray="1 2.5"></circle>
          <circle cx="50" cy="50" r="32"></circle>
          <path d="M50 8 C65 25 65 75 50 92 C35 75 35 25 50 8 Z"></path>
          <path d="M8 50 C25 65 75 65 92 50 C75 35 25 35 8 50 Z"></path>
          <path d="M21 21 C38 35 62 65 79 79 C65 62 35 38 21 21 Z"></path>
          <path d="M79 21 C62 35 38 65 21 79 C35 62 65 38 79 21 Z"></path>
        </svg>
      </div>

      {/* Main Authentication Container Card */}
      <div className="relative z-10 w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-xl shadow-primary-container/5 overflow-hidden transition-all duration-300">
        {/* Top Decorative Brass Bar */}
        <div className="w-full h-1.5 bg-gradient-to-r from-on-tertiary-container via-tertiary-fixed to-secondary"></div>
        
        <div className="p-6 md:p-space-xl flex flex-col items-center">
          {/* AyurSutra Lotus & Herb Brand Crest */}
          <div className="flex flex-col items-center text-center mb-space-lg">
            <Link to="/" className="relative w-20 h-20 mb-3 flex items-center justify-center rounded-full bg-surface-container-low shadow-sm hover:scale-105 transition-transform">
              <svg className="w-14 h-14" fill="none" viewBox="0 0 100 100">
                <path d="M50 14 C56 26 68 34 76 45 C66 48 57 43 50 35 C43 43 34 48 24 45 C32 34 44 26 50 14Z" stroke="#bb8f60" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                <path d="M22 46 C32 46 43 55 46 68 C35 67 25 60 16 52 C17 48 19 46 22 46Z" stroke="#243326" strokeLinejoin="round" strokeWidth="2.8"></path>
                <path d="M78 46 C68 46 57 55 54 68 C65 67 75 60 84 52 C83 48 81 46 78 46Z" stroke="#243326" strokeLinejoin="round" strokeWidth="2.8"></path>
                <path d="M32 35 C42 35 48 45 50 55 C40 54 32 46 25 40 C27 37 30 35 32 35Z" stroke="#bb8f60" strokeLinejoin="round" strokeWidth="2"></path>
                <path d="M68 35 C58 35 52 45 50 55 C60 54 68 46 75 40 C73 37 70 35 68 35Z" stroke="#bb8f60" strokeLinejoin="round" strokeWidth="2"></path>
                <path d="M26 61 C37 73 63 73 74 61" stroke="#243326" strokeLinecap="round" strokeWidth="3"></path>
                <path d="M50 34 C50 34 56 44 56 49 C56 52.3 53.3 55 50 55 C46.7 55 44 52.3 44 49 C44 44 50 34 50 34Z" fill="#243326"></path>
                <circle cx="48.5" cy="48" fill="#ffffff" r="1.3"></circle>
              </svg>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-fixed shadow-sm">
                <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
              </span>
            </Link>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-semibold">AyurSutra Clinical Sanctuary</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Secure Clinical Access & Workstation Authentication</p>
          </div>

          {/* Role Selector Toggle Pills */}
          <div className="w-full mb-space-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm uppercase text-outline tracking-wider">Clinical Station Role</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container font-label-sm text-label-sm text-on-secondary-container font-semibold">
                <span className="material-symbols-outlined text-[14px]">{currentRole.badgeIcon}</span> {currentRole.badgeText}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-surface-container-low p-1.5 rounded-xl">
              {Object.entries(ROLE_CONFIGS).map(([key, config]) => {
                const isActive = selectedRole === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleRoleSelect(key)}
                    className={`relative flex flex-col items-center text-center py-2.5 px-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-container text-surface shadow-sm'
                        : 'text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-lg mb-1 ${isActive ? 'text-on-tertiary-container' : 'text-secondary'}`}>
                      {config.icon}
                    </span>
                    <span className="font-label-md text-label-md font-semibold">{config.label}</span>
                    <span className={`font-body-sm text-[11px] ${isActive ? 'opacity-80 text-surface' : 'text-on-surface-variant'}`}>
                      {config.sublabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Authentication Form */}
          <form className="w-full space-y-space-md" onSubmit={handleSubmit}>
            {/* Workstation / Practitioner ID Input */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="clinicalId">
                Clinical Email / Workstation ID
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-outline text-lg pointer-events-none">badge</span>
                <input
                  id="clinicalId"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. vaidya.name@ayursutra.health"
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40 shadow-sm border border-outline-variant/40"
                />
              </div>
            </div>

            {/* Password Input with Strength Meter */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="practitionerPassword">
                  Security Password
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact hospital administration at ext 108.'); }} className="font-label-sm text-label-sm text-on-tertiary-container hover:underline">
                  Forgot Clinical Access Key?
                </a>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-outline text-lg pointer-events-none">key</span>
                <input
                  id="practitionerPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full h-11 pl-10 pr-11 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40 shadow-sm border border-outline-variant/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 p-1 rounded hover:bg-surface-container text-outline hover:text-on-surface transition-colors"
                  title="Toggle password visibility"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              {/* Real-time Entropy Indicator Bar */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden flex">
                  <div className={`h-full w-1/3 transition-all duration-300 ${strength.score >= 1 ? strength.color : 'bg-surface-container-high'}`}></div>
                  <div className={`h-full w-1/3 transition-all duration-300 ${strength.score >= 2 ? strength.color : 'bg-surface-container-high'}`}></div>
                  <div className={`h-full w-1/3 transition-all duration-300 ${strength.score >= 3 ? strength.color : 'bg-surface-container-high'}`}></div>
                </div>
                <span className={`font-label-sm text-[11px] font-medium whitespace-nowrap ${strength.textClass}`}>
                  {strength.label}
                </span>
              </div>
            </div>

            {/* Checkbox Workstation Preservation */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer"
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant">Remember this treatment console workstation</span>
              </label>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-label-sm text-outline">
                <span className="material-symbols-outlined text-[13px]">lock_clock</span> 12h Session Auto-Lock
              </span>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{authError}</span>
              </div>
            )}

            {/* Primary CTA Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-xl bg-primary-container text-surface font-headline-sm text-headline-sm flex items-center justify-center gap-2 shadow-md hover:bg-secondary transition-all active:scale-[0.99] group cursor-pointer"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-on-tertiary-container" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor"></path>
                    </svg>
                    <span className="font-label-lg text-label-lg">Verifying Vaidya Credentials...</span>
                  </div>
                ) : (
                  <span className="font-label-lg text-label-lg font-semibold tracking-wide flex items-center gap-2">
                    Sign In to Clinic Workspace
                    <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Dynamic Clinic Notice Drawer */}
          <div className="mt-6 w-full p-3.5 rounded-lg bg-surface-container-low flex items-start gap-3">
            <div className="p-1 rounded bg-secondary-container text-on-secondary-container mt-0.5">
              <span className="material-symbols-outlined text-base">nest_eco_leaf</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-label-md text-label-md text-on-surface font-semibold">Morning Panchakarma Ward Synchronization</h4>
              <p className="font-body-sm text-[12px] text-on-surface-variant mt-0.5 line-clamp-1">8 patients prepared for Vamana & Shirodhara. All vital sensor feeds calibrated.</p>
            </div>
            <span className="font-label-sm text-[10px] text-outline self-center whitespace-nowrap">Station #04</span>
          </div>

          {/* Compliance & Security Badges */}
          <div className="w-full mt-space-md pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-4 text-center">
            <div className="flex items-center gap-1.5 font-label-sm text-[11px] text-outline">
              <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
              <span>256-Bit SSL Encrypted</span>
            </div>
            <span className="text-outline-variant">•</span>
            <div className="flex items-center gap-1.5 font-label-sm text-[11px] text-outline">
              <span className="material-symbols-outlined text-[14px] text-on-tertiary-container">policy</span>
              <span>HIPAA & AYUSH EHR Standards</span>
            </div>
            <span className="text-outline-variant">•</span>
            <div className="flex items-center gap-1.5 font-label-sm text-[11px] text-outline">
              <span className="material-symbols-outlined text-[14px] text-secondary">history</span>
              <span>Full Audit Logged</span>
            </div>
          </div>

          {/* Clinic IT Help Desk Callout */}
          <div className="mt-4 text-center">
            <p className="font-body-sm text-[12px] text-on-surface-variant">
              Locked out or need emergency roster shift?{' '}
              <a className="font-medium text-primary hover:text-secondary underline underline-offset-2 ml-1" href="#desk" onClick={(e) => { e.preventDefault(); alert('Hospital IT Desk: Ext 108 (24x7)'); }}>
                Contact Hospital IT Desk (Ext: 108)
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
