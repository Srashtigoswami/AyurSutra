import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Therapists() {
  const [activeTab, setActiveTab] = useState('ALL');

  const therapistsList = [
    {
      id: 1,
      name: 'Suresh Nair',
      role: 'Lead Panchakarma Tech • 9 Yrs Exp',
      certification: 'AYUSH / CCIM L3',
      specializations: 'Kati Basti, Shirodhara, Pizhichil, Njavara Kizhi',
      shift: '07:30 – 15:30 (Morning Core)',
      workload: 'Daily Load: 3/4 Sessions (Fatigue Safe)',
      currentChamber: 'Chamber 01: Droni 1A',
      currentProcedure: 'Active Sarvanga Abhyanga (With Manoj)',
      status: 'In Session',
      statusColor: 'bg-on-tertiary-container text-surface',
    },
    {
      id: 2,
      name: 'Manoj Kumar',
      role: 'Senior Therapist • 7 Yrs Exp',
      certification: 'Panchakarma Certified',
      specializations: 'Synchronized Abhyanga, Bashpa Sweda, Patra Pinda',
      shift: '07:30 – 15:30 (Morning Core)',
      workload: 'Daily Load: 3/4 Sessions',
      currentChamber: 'Chamber 01: Droni 1A',
      currentProcedure: 'Synchronized Sarvanga Abhyanga',
      status: 'In Session',
      statusColor: 'bg-on-tertiary-container text-surface',
    },
    {
      id: 3,
      name: 'Lakshmi Warrier',
      role: 'Specialist Therapist • 11 Yrs Exp',
      certification: 'Kerala Traditional Kalari & Ayurveda',
      specializations: 'Shirodhara, Ksheeradhoomam, Mukha Lepam',
      shift: '08:00 – 16:00',
      workload: 'Daily Load: 2/4 Sessions',
      currentChamber: 'Room 3 Prep Area',
      currentProcedure: 'Steam Herb Formulation Turnover',
      status: 'Ready',
      statusColor: 'bg-secondary text-surface',
    },
    {
      id: 4,
      name: 'Deepa Varma',
      role: 'Therapist • 4 Yrs Exp',
      certification: 'D.Pharm Ayurveda & Panchakarma',
      specializations: 'Nadi Sweda, Udvartana, Lepana',
      shift: '08:00 – 16:00',
      workload: 'Daily Load: 2/4 Sessions',
      currentChamber: 'Waiting Chamber 03',
      currentProcedure: 'Ready for Next Session',
      status: 'Ready',
      statusColor: 'bg-secondary text-surface',
    },
  ];

  const filtered =
    activeTab === 'ALL'
      ? therapistsList
      : therapistsList.filter((t) =>
          activeTab === 'READY' ? t.status === 'Ready' : t.status === 'In Session'
        );

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Header (Matching Stitch Screen 9) */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-space-lg pb-space-xs">
        <div className="space-y-space-xs">
          <div className="flex items-center gap-space-xs">
            <span className="font-label-sm text-label-sm text-on-tertiary-container uppercase tracking-wider font-semibold text-xs">
              AyurSutra Panchakarma Operation Suite
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
            <span className="font-label-sm text-label-sm text-secondary font-medium flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              NABH Shift Compliance: Active (Fatigue Buffer Monitored)
            </span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight text-3xl">
            Therapist Roster & Duty Station Console
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl text-sm">
            Real-time technician allocation, classical karma procedural directives, clinical temperature telemetry, and NABH fatigue-protected scheduling.
          </p>
        </div>

        {/* Quick Metrics Ribbon */}
        <div className="flex items-center gap-space-sm bg-surface-container-lowest p-space-xs rounded-xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-2 px-space-md py-space-xs bg-surface-container-low rounded-lg text-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-secondary"></div>
            <div>
              <strong className="block text-primary text-base">8</strong>
              <span className="text-on-surface-variant">Active Techs</span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-space-md py-space-xs bg-surface-container-low rounded-lg text-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container"></div>
            <div>
              <strong className="block text-primary text-base">4</strong>
              <span className="text-on-surface-variant">In Session</span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-space-md py-space-xs bg-surface-container-low rounded-lg text-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-600"></div>
            <div>
              <strong className="block text-primary text-base">2</strong>
              <span className="text-on-surface-variant">Ready Standby</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-xs bg-surface-container-low p-1.5 rounded-xl border border-outline-variant/30">
          {[
            { id: 'ALL', label: 'All Staff (8)' },
            { id: 'READY', label: 'Available / Ready (2)' },
            { id: 'SESSION', label: 'In Session (4)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-space-md py-space-xs rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/schedule"
          className="h-10 px-space-md bg-primary-container text-surface hover:bg-secondary rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">calendar_month</span>
          <span>View Live Shift Matrix</span>
        </Link>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-container text-surface flex items-center justify-center font-bold text-base shrink-0 border border-on-tertiary-container/30">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-headline-sm text-base text-primary font-bold">{t.name}</h3>
                  <span className="text-xs text-on-surface-variant block">{t.role}</span>
                  <span className="text-xs text-secondary font-medium block mt-0.5">
                    Certification: {t.certification}
                  </span>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${t.statusColor}`}>
                {t.status}
              </span>
            </div>

            <div className="bg-surface-container-low p-2.5 rounded-lg my-space-sm text-xs space-y-1">
              <div>
                <strong className="text-primary">Karma Expertise:</strong> {t.specializations}
              </div>
              <div className="flex items-center justify-between text-on-surface-variant pt-1 border-t border-outline-variant/20">
                <span>📍 {t.currentChamber}</span>
                <span className="text-primary font-medium">{t.workload}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs">
              <span className="text-on-surface-variant">Shift: {t.shift}</span>
              <button className="text-on-tertiary-container font-semibold hover:underline">
                View Duty Log &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
