import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import dashboardService from '../services/dashboardService';
import patientService from '../services/patientService';

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalPatients: 0,
    upcomingSessions: 28,
    completedSessions: 16,
    availableTherapists: 6,
    lowStockMedicines: 3,
    pendingFollowUps: 5,
  });
  const [recentPatients, setRecentPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, patientsRes] = await Promise.all([
        dashboardService.getSummary().catch(() => ({ data: {} })),
        patientService.getAll(0, 5).catch(() => ({ data: { content: [] } })),
      ]);

      if (summaryRes.data) {
        setSummary((prev) => ({
          ...prev,
          totalPatients: summaryRes.data.totalPatients ?? prev.totalPatients,
        }));
      }
      if (patientsRes.data && patientsRes.data.content) {
        setRecentPatients(patientsRes.data.content);
      }
    } catch (err) {
      console.warn('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const sampleLiveSessions = [
    {
      room: 'Chamber 01',
      droni: 'Teak Droni A',
      patient: 'Ananya Sharma',
      patientId: 'AYS-00104',
      procedure: 'Abhyanga + Bashpa Sweda',
      tailam: 'Dhanwantharam Taila (Warm)',
      dosha: 'Vata-Pitta',
      therapists: 'Manoj & Suresh',
      progress: 75,
      timeRemaining: '15m left',
      status: 'In Progress',
      vital: 'Normal Pulse (72 bpm)',
    },
    {
      room: 'Chamber 02',
      droni: 'Dhara Unit B',
      patient: 'Vikramaditya Roy',
      patientId: 'AYS-00088',
      procedure: 'Takradhara (Cooling)',
      tailam: 'Medicated Buttermilk + Musta',
      dosha: 'Pitta Pradhana',
      therapists: 'Rajesh K.',
      progress: 30,
      timeRemaining: '35m left',
      status: 'In Progress',
      vital: 'BP 124/82 mmHg',
    },
    {
      room: 'Chamber 03',
      droni: 'Teak Droni C',
      patient: 'Meenakshi Iyer',
      patientId: 'AYS-00112',
      procedure: 'Patra Pinda Swedana',
      tailam: 'Kottamchukkadi Choornam',
      dosha: 'Kapha-Vata',
      therapists: 'Lakshmi & Deepa',
      progress: 90,
      timeRemaining: '5m left',
      status: 'Finishing',
      vital: 'Rest Interval Scheduled',
    },
    {
      room: 'Chamber 04',
      droni: 'Basti Room',
      patient: 'Devendra Patel',
      patientId: 'AYS-00095',
      procedure: 'Kala Basti (Niruha Cycle)',
      tailam: 'Erandamooladi Kashayam',
      dosha: 'Vata Shodana',
      therapists: 'Dr. Vaidya K. / Ramesh',
      progress: 10,
      timeRemaining: 'Upcoming 11:30 AM',
      status: 'Scheduled',
      vital: 'Vaidya Lock Verified',
    },
  ];

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Upper Clinical Shift Status Bar */}
      <div className="w-full bg-surface-container-lowest rounded-xl shadow-sm px-space-lg py-space-md flex flex-wrap items-center justify-between gap-space-md border border-outline-variant/30">
        <div className="flex flex-wrap items-center gap-space-md">
          <div className="w-10 h-10 rounded-lg bg-primary-container text-surface flex items-center justify-center shadow-inner">
            <span className="material-symbols-outlined text-[22px]">calendar_today</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold text-lg">
                Active Clinic Day: Monday Shift
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-xs">
              <span>Morning Shift (07:30 AM – 02:00 PM)</span>
              <span className="text-outline">•</span>
              <span>Chief Supervisor: Dr. Vaidya Sreedhar (BAMS)</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-lg flex-wrap">
          {/* Bed Occupancy Gauge Pill */}
          <div className="bg-surface-container-low px-space-md py-space-xs rounded-xl flex items-center gap-space-md">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Sanctuary Occupancy</span>
              <span className="font-headline-sm text-headline-sm text-primary leading-tight font-semibold">
                84% <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">(21 / 25 Beds)</span>
              </span>
            </div>
            <div className="w-16 h-2 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="bg-secondary h-full rounded-full w-[84%] transition-all duration-700"></div>
            </div>
          </div>

          {/* Quick Protocol Action */}
          <div className="flex items-center gap-space-xs">
            <Link
              to="/patients/new"
              className="px-space-md py-2.5 rounded-lg bg-primary-container hover:bg-secondary text-on-primary font-label-md text-label-md flex items-center gap-space-xs shadow-sm transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              <span>Admit Patient</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Executive & Clinical Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-gutter">
        {/* 1. Total Active Patients */}
        <Link to="/patients" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Active Patients</span>
            <div className="w-7 h-7 rounded-lg bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">groups</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight text-3xl">
              {summary.totalPatients}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-secondary">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            <span className="font-medium">+12% this month</span>
          </div>
        </Link>

        {/* 2. Upcoming Sessions */}
        <Link to="/schedule" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-sky-600"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Upcoming Today</span>
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">schedule</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight text-3xl">
              {summary.upcomingSessions}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-sky-800">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
            <span>Next: 11:30 AM (Room 2)</span>
          </div>
        </Link>

        {/* 3. Completed Sessions */}
        <Link to="/schedule" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-600"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Completed Today</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight text-3xl">
              {summary.completedSessions}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-emerald-700">
            <span className="material-symbols-outlined text-[16px]">done_all</span>
            <span>100% vital logs verified</span>
          </div>
        </Link>

        {/* 4. Available Therapists */}
        <Link to="/therapists" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-primary-container"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">On-Duty Therapists</span>
            <div className="w-7 h-7 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">self_improvement</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight text-3xl">
              {summary.availableTherapists}/8
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span>2 Synchronized Pairs</span>
          </div>
        </Link>

        {/* 5. Botanical Stock Warning */}
        <Link to="/medicines" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-600"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Dispensary Stock</span>
            <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">warning</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-amber-700 font-semibold tracking-tight text-3xl">
              {summary.lowStockMedicines} Low
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-amber-800">
            <span>Reorder Threshold Met</span>
          </div>
        </Link>

        {/* 6. Pending Follow-ups */}
        <Link to="/follow-ups" className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-on-tertiary-container"></div>
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Follow-up Audits</span>
            <div className="w-7 h-7 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">update</span>
            </div>
          </div>
          <div className="my-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight text-3xl">
              {summary.pendingFollowUps} Due
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-tertiary-container">
            <span className="material-symbols-outlined text-[16px]">priority_high</span>
            <span>Samsarjana Consults</span>
          </div>
        </Link>
      </div>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Left Column (8 cols): Live Procedure Schedule Table */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col">
          <div className="p-space-md bg-surface-container-low/60 flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary text-[22px]">vital_signs</span>
              <span className="font-headline-sm text-headline-sm text-primary font-semibold text-lg">
                Active Panchakarma Procedures (Today's Droni Schedule)
              </span>
            </div>
            <Link to="/schedule" className="font-label-md text-label-md text-on-tertiary-container hover:text-primary transition-colors flex items-center gap-0.5 font-semibold">
              Full Calendar <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider border-b border-outline-variant/30">
                  <th className="py-3 px-space-md">Chamber / Droni</th>
                  <th className="py-3 px-space-md">Patient Dossier</th>
                  <th className="py-3 px-space-md">Prescribed Protocol</th>
                  <th className="py-3 px-space-md">Therapist Crew</th>
                  <th className="py-3 px-space-md">Progress & Vitals</th>
                  <th className="py-3 px-space-md text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 font-body-sm text-body-sm">
                {sampleLiveSessions.map((s, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-3.5 px-space-md">
                      <span className="font-semibold text-primary block">{s.room}</span>
                      <span className="text-xs text-on-surface-variant">{s.droni}</span>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="font-medium text-primary block">{s.patient}</span>
                      <span className="font-mono text-xs text-secondary font-bold">{s.patientId}</span>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="font-medium text-on-surface block">{s.procedure}</span>
                      <span className="text-xs text-on-surface-variant italic">{s.tailam}</span>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="text-primary font-medium">{s.therapists}</span>
                    </td>
                    <td className="py-3.5 px-space-md min-w-[140px]">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-secondary">{s.status}</span>
                        <span className="text-on-surface-variant">{s.timeRemaining}</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden mb-1">
                        <div
                          className="bg-secondary h-full rounded-full transition-all duration-500"
                          style={{ width: `${s.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-[11px] text-on-surface-variant block">{s.vital}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-right">
                      <Link
                        to="/schedule"
                        className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-primary font-label-sm text-label-sm transition-colors inline-block"
                      >
                        Monitor
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (4 cols): Botanical Depletion & Bed Summary */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          {/* Recent Admissions from Live Backend */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-space-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-primary font-semibold text-base">
                Recent Patient Admissions
              </span>
              <Link to="/patients" className="font-label-sm text-label-sm text-on-tertiary-container hover:underline">
                View All
              </Link>
            </div>
            {recentPatients.length === 0 ? (
              <p className="text-on-surface-variant text-sm py-4 text-center">No patients registered yet.</p>
            ) : (
              <div className="divide-y divide-outline-variant/20">
                {recentPatients.map((p) => (
                  <Link
                    key={p.id}
                    to={`/patients/${p.id}`}
                    className="py-2.5 flex items-center justify-between hover:bg-surface-container-low/50 px-1 rounded transition-colors"
                  >
                    <div>
                      <strong className="text-sm text-primary block">{p.firstName} {p.lastName}</strong>
                      <span className="text-xs font-mono text-secondary font-bold">{p.patientId}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{p.phone}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Dispensary Low-Stock Alert Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-space-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-amber-700">
                <span className="material-symbols-outlined text-[20px]">oil_barrel</span>
                <span className="font-headline-sm text-headline-sm font-semibold text-base">
                  Dispensary Oil Depletion
                </span>
              </div>
              <Link to="/medicines" className="font-label-sm text-label-sm text-on-tertiary-container hover:underline">
                Restock
              </Link>
            </div>

            <div className="space-y-2 mt-1">
              <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between text-xs">
                <div>
                  <strong className="text-primary block font-medium">Mahanarayana Taila</strong>
                  <span className="text-on-surface-variant">Batch #MN-2026-08 • 350ml left</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold font-mono">
                  &lt; 500ml Reorder
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between text-xs">
                <div>
                  <strong className="text-primary block font-medium">Ksheerabala (101 Avartana)</strong>
                  <span className="text-on-surface-variant">Batch #KB-101-44 • 120ml left</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold font-mono">
                  &lt; 250ml Reorder
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between text-xs">
                <div>
                  <strong className="text-primary block font-medium">Dashamoola Kwatha Churna</strong>
                  <span className="text-on-surface-variant">Batch #DM-KW-91 • 1.2kg left</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold font-mono">
                  &lt; 2kg Reorder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
