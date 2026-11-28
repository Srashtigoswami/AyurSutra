import React, { useState } from 'react';

const QUEUE_PATIENTS = [
  {
    id: 'p-104',
    name: 'Arun Menon',
    uhid: 'AYS-00104',
    age: 46,
    gender: 'M',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    dayPost: 'Day 1 Post-Discharge',
    followUpNum: 'Follow-Up #1 of 3',
    protocol: '14-Day Vata-Vyadhi Shodhana',
    indication: 'Gridhrasi (Sciatic Radiculopathy)',
    therapyMatrix: 'Kati Basti + Yoga Basti Completed',
    time: 'Today, 11:30 AM IST',
    location: 'In-Clinic • Consultation Suite 2',
    vasCurrent: 1.5,
    vasBaseline: 8.5,
    reliefPct: 85,
    slr: '75° Bilateral (Normal)',
    slrBaseline: '30° Left',
    gait: 'Normal Stride Restored',
    agni: 'sama',
    kostha: 'Madhyama Kostha Restored (Sahaja Pravritti)',
    samsarjanaStep: 'Step 4 of 6: Transitioning to Yusha & Mamsa Rasa',
    status: 'due',
  },
  {
    id: 'p-102',
    name: 'Sunitha Krishnan',
    uhid: 'AYS-00102',
    age: 52,
    gender: 'F',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    dayPost: 'Day 7 Post-Virechana',
    followUpNum: 'Review #2',
    protocol: 'Virechana & Pitta Shodhana',
    indication: 'Amlapitta & Eczematous Dermatitis',
    therapyMatrix: 'Snehapana + Virechana Karma',
    time: 'Today, 01:00 PM IST (Tele-AYUSH)',
    location: 'Tele-AYUSH HD Video Bridge',
    vasCurrent: 2.0,
    vasBaseline: 7.0,
    reliefPct: 78,
    slr: 'Normal (N/A)',
    slrBaseline: 'N/A',
    gait: 'Full vitality',
    agni: 'sama',
    kostha: 'Soft daily evacuation',
    samsarjanaStep: 'Completed Step 6 • Normal Pathya Diet',
    status: 'due',
  },
  {
    id: 'p-103',
    name: 'Venugopal Nambiar',
    uhid: 'AYS-00103',
    age: 63,
    gender: 'M',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    dayPost: 'Day 14 Post-Panchakarma',
    followUpNum: 'Maintenance',
    protocol: 'Janu Basti & Patra Potali Swedana',
    indication: 'Sandhivata (Osteoarthritis Knee)',
    therapyMatrix: 'Janu Basti 7 cycles',
    time: 'Today, 03:30 PM IST (Audio Review)',
    location: 'Audio Tele-Consultation',
    vasCurrent: 3.0,
    vasBaseline: 8.0,
    reliefPct: 70,
    slr: '80° Bilateral',
    slrBaseline: '55° Bilateral',
    gait: 'Unassisted ambulation',
    agni: 'sama',
    kostha: 'Regular daily',
    samsarjanaStep: 'Rasayana Phase: Chyavanprash Daily',
    status: 'due',
  },
  {
    id: 'p-105',
    name: 'Deepa Varma',
    uhid: 'AYS-00105',
    age: 38,
    gender: 'F',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    dayPost: 'Day 3 Post-Nasya',
    followUpNum: 'Follow-Up #1',
    protocol: 'Marsha Nasya Protocol (Anu Taila)',
    indication: 'Suryavarta (Chronic Migraine)',
    therapyMatrix: 'Shirodhara + Nasya 7 Days',
    time: 'Tomorrow, 10:00 AM IST',
    location: 'In-Clinic • Consultation Suite 1',
    vasCurrent: 1.0,
    vasBaseline: 9.0,
    reliefPct: 90,
    slr: 'Normal',
    slrBaseline: 'Normal',
    gait: 'Relaxed, headache free',
    agni: 'sama',
    kostha: 'Healthy',
    samsarjanaStep: 'Step 5 of 6: Light Khichdi & Ushnodaka',
    status: 'scheduled',
  },
  {
    id: 'p-106',
    name: 'Mathew Abraham',
    uhid: 'AYS-00106',
    age: 50,
    gender: 'M',
    photo: null,
    dayPost: '2 Days Past Protocol Check',
    followUpNum: 'Overdue Protocol Check',
    protocol: 'Vamana Karma for Tamaka Shwasa',
    indication: 'Tamaka Shwasa (Bronchial Asthma)',
    therapyMatrix: 'Vamana + Swedana completed',
    time: 'Overdue (Missed Call)',
    location: 'Urgent Phone Outreach',
    vasCurrent: 4.5,
    vasBaseline: 8.5,
    reliefPct: 52,
    slr: 'Normal',
    slrBaseline: 'Normal',
    gait: 'Moderate exertion fatigue',
    agni: 'manda',
    kostha: 'Irregular post-vamana',
    samsarjanaStep: 'Requires Diet Adjustment Call',
    status: 'overdue',
  },
];

export default function FollowUps() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState('p-104');
  
  // Interactive clinical state for active consultation
  const [activeAgni, setActiveAgni] = useState('sama');
  const [currentVas, setCurrentVas] = useState(1.5);
  const [dietChecks, setDietChecks] = useState({
    ushnodaka: true,
    noCold: true,
    noAC: true,
  });
  const [toastMessage, setToastMessage] = useState(null);

  const selectedPatient = QUEUE_PATIENTS.find(p => p.id === selectedPatientId) || QUEUE_PATIENTS[0];

  const filteredPatients = QUEUE_PATIENTS.filter(p => {
    if (activeFilter === 'due' && p.status !== 'due') return false;
    if (activeFilter === 'overdue' && p.status !== 'overdue') return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchUhid = p.uhid.toLowerCase().includes(q);
      const matchInd = p.indication.toLowerCase().includes(q);
      if (!matchName && !matchUhid && !matchInd) return false;
    }
    return true;
  });

  const handleCompleteConsultation = () => {
    setToastMessage(`Consultation & Outcome Log recorded for ${selectedPatient.name} (${selectedPatient.uhid}). Signed by Dr. Anand Vaidya.`);
    setTimeout(() => setToastMessage(null), 4500);
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 md:px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-primary text-surface px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-on-tertiary-container animate-bounce">
          <span className="material-symbols-outlined text-secondary text-[22px]">verified</span>
          <span className="font-label-md text-label-md font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Breadcrumb & Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
          <span className="hover:text-primary cursor-pointer transition-colors">Clinical Sanctuary</span>
          <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Post-Operative & Discharge</span>
          <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
          <span className="text-primary font-semibold">Follow-Up & Recovery Outcome Studio</span>
        </div>
        <div className="flex items-center gap-space-md">
          <div className="flex items-center gap-space-xs bg-surface-container px-space-sm py-1 rounded-full text-secondary font-label-sm text-label-sm">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            NABH Standard AYUSH-5.4 • Cohort Q4 2024
          </div>
          <div className="flex items-center gap-space-xs text-outline font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            EHR Tele-AYUSH Protocol Encrypted
          </div>
        </div>
      </div>

      {/* 1. Sub-Header & Recovery Outcomes Overview */}
      <div className="relative overflow-hidden bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col xl:flex-row xl:items-end justify-between gap-space-lg">
          <div className="flex flex-col max-w-4xl">
            <div className="flex items-center gap-space-xs mb-space-xs">
              <span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm tracking-wide uppercase">
                Paschat-Karma Longitudinal Analytics
              </span>
              <span className="text-outline text-body-sm font-body-sm">•</span>
              <span className="text-on-surface-variant text-body-sm font-body-sm">Cohort Phase: Day 1 to Day 60 Post-Discharge</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight">
              Post-Panchakarma Follow-Up & Clinical Recovery Tracker
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
              Longitudinal assessment of Agni rehabilitation, Dosha equilibrium, symptom resolution & Rasayana regimens under classical Charaka & Sushruta guidelines.
            </p>
          </div>
          {/* Quick Action Trigger Group */}
          <div className="flex items-center gap-space-sm self-start xl:self-end">
            <button
              onClick={() => alert('Exporting AYUSH Clinical Registry format to CSV/PDF...')}
              className="flex items-center gap-space-xs px-space-md py-space-xs rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-label-lg transition-all shadow-sm"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">file_download</span>
              <span>Export AYUSH Registry</span>
            </button>
            <button
              onClick={() => alert('New recovery consult initiated for next available patient in queue.')}
              className="flex items-center gap-space-xs px-space-md py-space-xs rounded-xl bg-primary-container text-surface hover:bg-secondary transition-all font-label-lg text-label-lg shadow-sm"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              <span>New Recovery Record</span>
            </button>
          </div>
        </div>

        {/* 4 High-Level Metric Tiles (Bento Pattern) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mt-space-lg">
          {/* Tile 1 */}
          <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between group hover:bg-surface-container transition-all">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Pipeline Active</span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">patient_list</span>
              </span>
            </div>
            <div className="mt-space-md flex items-baseline gap-space-xs">
              <span className="font-headline-lg text-headline-lg font-bold text-primary">36</span>
              <span className="font-label-md text-label-md text-on-surface-variant font-medium">Patients in Paschat-Karma</span>
            </div>
            <div className="mt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+4 discharged this week</span>
            </div>
          </div>

          {/* Tile 2 */}
          <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between group hover:bg-surface-container transition-all">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Symptom Relief</span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-tertiary-container shadow-sm">
                <span className="material-symbols-outlined text-[20px]">ecg_heart</span>
              </span>
            </div>
            <div className="mt-space-md flex items-baseline gap-space-xs">
              <span className="font-headline-lg text-headline-lg font-bold text-primary">84.6%</span>
              <span className="font-label-md text-label-md text-on-surface-variant font-medium">Resolution Index</span>
            </div>
            <div className="mt-space-xs flex items-center gap-space-xs text-on-tertiary-container font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">auto_graph</span>
              <span>VAS Pain scale baseline -7.0 pts</span>
            </div>
          </div>

          {/* Tile 3 */}
          <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between group hover:bg-surface-container transition-all">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Today's Consults</span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">calendar_clock</span>
              </span>
            </div>
            <div className="mt-space-md flex items-baseline gap-space-xs">
              <span className="font-headline-lg text-headline-lg font-bold text-primary">8</span>
              <span className="font-label-md text-label-md text-on-surface-variant font-medium">Patient Reviews</span>
            </div>
            <div className="mt-space-xs flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
              <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-primary font-semibold">3 In-Clinic</span>
              <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-secondary font-semibold">5 Tele-AYUSH</span>
            </div>
          </div>

          {/* Tile 4 */}
          <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between group hover:bg-surface-container transition-all">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Samsarjana Diet</span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">soup_kitchen</span>
              </span>
            </div>
            <div className="mt-space-md flex items-baseline gap-space-xs">
              <span className="font-headline-lg text-headline-lg font-bold text-secondary">92%</span>
              <span className="font-label-md text-label-md text-on-surface-variant font-medium">Phase 1-3 Adherence</span>
            </div>
            <div className="mt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">task_alt</span>
              <span>Ushnodaka & Peya Verified</span>
            </div>
          </div>
        </div>

        {/* Filter Chips Row */}
        <div className="flex flex-wrap items-center justify-between gap-space-sm mt-space-lg pt-space-md border-t border-surface-container">
          <div className="flex flex-wrap items-center gap-space-xs">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-space-md py-1.5 rounded-full font-label-md text-label-md shadow-sm transition-colors ${
                activeFilter === 'all' ? 'bg-primary-container text-surface' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
              }`}
            >
              All Follow-ups (36)
            </button>
            <button
              onClick={() => setActiveFilter('due')}
              className={`px-space-md py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-colors ${
                activeFilter === 'due' ? 'bg-primary-container text-surface' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span>Due Today</span>
              <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[11px] flex items-center justify-center">8</span>
            </button>
            <button
              onClick={() => setActiveFilter('overdue')}
              className={`px-space-md py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-colors ${
                activeFilter === 'overdue' ? 'bg-primary-container text-surface' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span>Overdue / Missed</span>
              <span className="w-5 h-5 rounded-full bg-error-container text-on-error-container font-bold text-[11px] flex items-center justify-center">2</span>
            </button>
            <button
              className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md"
            >
              Paschat-Karma Phase (Day 1-7)
            </button>
            <button
              className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md"
            >
              Rasayana Sustained (Day 8-60)
            </button>
          </div>
          <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
            <span>Sort by:</span>
            <select aria-label="Sort follow-up queue" className="bg-surface-container rounded-lg px-space-sm py-1 font-label-sm text-label-sm text-primary focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer">
              <option>Severity & Timeline Urgency</option>
              <option>Appointment Slot (Ascending)</option>
              <option>Dosha Disparity Score</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. Two-Column Clinical Assessment Interface */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
        {/* LEFT COLUMN (~40% width on xl: 5 cols) */}
        <div className="xl:col-span-5 flex flex-col gap-space-md">
          {/* Search & Control Well */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-primary font-semibold">Recovery Queue</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded">
                {filteredPatients.length} Patients Shown
              </span>
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-outline text-[18px]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by UHID, patient name, dosha, or therapy..."
                className="w-full h-10 pl-9 pr-space-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
              />
            </div>
          </div>

          {/* Patient Queue Cards */}
          <div className="flex flex-col gap-space-sm">
            {filteredPatients.map((patient) => {
              const isSelected = patient.id === selectedPatientId;
              const isOverdue = patient.status === 'overdue';

              if (isOverdue) {
                return (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatientId(patient.id)}
                    className="bg-error-container/20 rounded-xl p-space-md shadow-sm transition-all cursor-pointer border border-error/30"
                  >
                    <div className="flex items-start justify-between gap-space-sm">
                      <div className="flex items-center gap-space-sm">
                        <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-bold text-headline-sm">
                          MA
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-space-xs">
                            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">{patient.name}</span>
                            <span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm font-bold">Overdue</span>
                          </div>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{patient.uhid} • {patient.dayPost}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-error/10 text-error font-label-sm text-label-sm font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">priority_high</span> Missed Call
                      </span>
                    </div>
                    <div className="mt-space-sm text-body-sm font-body-sm text-on-surface">
                      <span className="text-error font-medium">Urgent Dietetic Check-in:</span> Risk of improper Samsarjana Krama transition post-Vamana. Immediate care coordinator dispatch requested.
                    </div>
                    <div className="mt-space-sm flex items-center justify-between pt-space-xs">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Triggered redial from Tele-AYUSH clinic switchboard.');
                        }}
                        className="px-space-sm py-1 rounded bg-error text-on-error font-label-sm text-label-sm hover:opacity-95 transition-opacity flex items-center gap-1"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[14px]">phone_forwarded</span>
                        Trigger Redial
                      </button>
                      <span className="text-on-surface-variant font-label-sm text-label-sm">Assigned: Nurse Lakshmi</span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`relative rounded-xl p-space-md shadow-sm cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-surface-container-lowest ring-2 ring-primary shadow-md'
                      : 'bg-surface-container-lowest hover:bg-surface-container-low/70'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-on-tertiary-container rounded-r-full"></div>
                  )}
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-space-sm">
                      <img
                        src={patient.photo}
                        alt={patient.name}
                        className="w-11 h-11 rounded-full object-cover shadow-sm"
                      />
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-xs">
                          <span className="font-headline-sm text-headline-sm text-primary font-semibold">{patient.name}</span>
                          <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm">
                            {patient.age} / {patient.gender}
                          </span>
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          {patient.uhid} • {patient.dayPost}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                      {patient.followUpNum}
                    </span>
                  </div>

                  {/* Protocol & Condition Meta */}
                  <div className="mt-space-md p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1">
                    <div className="flex items-center justify-between text-body-sm font-body-sm">
                      <span className="text-on-surface-variant font-medium">Classical Protocol:</span>
                      <span className="text-primary font-semibold">{patient.protocol}</span>
                    </div>
                    <div className="flex items-center justify-between text-body-sm font-body-sm">
                      <span className="text-on-surface-variant font-medium">Clinical Indication:</span>
                      <span className="text-on-surface font-semibold">{patient.indication}</span>
                    </div>
                    <div className="flex items-center justify-between text-body-sm font-body-sm">
                      <span className="text-on-surface-variant font-medium">Therapy Matrix:</span>
                      <span className="text-secondary font-medium">{patient.therapyMatrix}</span>
                    </div>
                  </div>

                  {/* Time & Status Strip */}
                  <div className="mt-space-sm flex items-center justify-between pt-space-xs">
                    <div className="flex items-center gap-1.5 text-primary font-label-md text-label-md font-semibold">
                      <span className="material-symbols-outlined text-[18px] text-on-tertiary-container">schedule</span>
                      <span>{patient.time}</span>
                    </div>
                    <span className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded">
                      <span className="material-symbols-outlined text-[14px]">meeting_room</span>
                      <span>{patient.location}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Clinical Recovery Benchmark Widget */}
          <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm">
            <div className="flex items-center justify-between mb-space-xs">
              <span className="font-headline-sm text-headline-sm text-primary font-semibold">Panchakarma Discharge Benchmark</span>
              <span className="material-symbols-outlined text-secondary text-[20px]">auto_graph</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-sm">
              Cumulative cohort progression across 142 completed outcomes:
            </p>
            <div className="flex flex-col gap-space-sm">
              <div>
                <div className="flex justify-between font-label-sm text-label-sm mb-1">
                  <span className="text-primary font-medium">Agni Deepana & Pachana Success</span>
                  <span className="text-primary font-bold">94%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '94%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between font-label-sm text-label-sm mb-1">
                  <span className="text-primary font-medium">Zero Recurrence at 90 Days</span>
                  <span className="text-primary font-bold">88.2%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full bg-on-tertiary-container rounded-full" style={{ width: '88.2%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Clinical Follow-Up Consultation & Outcome Studio (~60% width on xl: 7 cols) */}
        <div className="xl:col-span-7 flex flex-col gap-space-lg">
          {/* Studio Main Card */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md flex flex-col gap-space-lg">
            {/* Header Strip */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-md border-b border-surface-container">
              <div>
                <div className="flex items-center gap-space-xs">
                  <span className="px-2 py-0.5 rounded bg-primary-container text-surface font-label-sm text-label-sm font-semibold">
                    ACTIVE CONSULTATION
                  </span>
                  <span className="text-outline text-body-sm font-body-sm">•</span>
                  <span className="text-on-surface-variant font-label-sm text-label-sm">Session #1</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold mt-1">
                  Clinical Consultation Studio — {selectedPatient.name} ({selectedPatient.uhid})
                </h2>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md mt-0.5">
                  <span className="material-symbols-outlined text-[16px] text-secondary">stethoscope</span>
                  <span>Lead Vaidya: <strong className="text-primary">Dr. Anand Vaidya, BAMS, MD (Ayur)</strong></span>
                  <span className="text-outline">•</span>
                  <span>Discharged: <strong>Oct 23, 2024</strong></span>
                </div>
              </div>
              <div className="flex items-center gap-space-xs">
                <button
                  onClick={() => alert(`Consultation history printed for ${selectedPatient.name}.`)}
                  className="w-9 h-9 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-primary transition-colors"
                  title="Print Consultation History"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">print</span>
                </button>
                <button
                  onClick={() => alert(`Connecting secure Tele-AYUSH HD video call with ${selectedPatient.name}...`)}
                  className="w-9 h-9 rounded-lg bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-surface flex items-center justify-center transition-colors"
                  title="Tele-AYUSH Bridge"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">video_call</span>
                </button>
              </div>
            </div>

            {/* Section 1: Objective Symptom Resolution & Functional Score */}
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary text-[22px]">speed</span>
                  <span className="font-headline-sm text-headline-sm text-primary font-semibold">
                    1. Objective Symptom Resolution & Functional Score
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                  {selectedPatient.reliefPct}% Marked Improvement
                </span>
              </div>

              {/* Pain Score Comparison Visual Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md items-center">
                {/* Radial Gauge SVG */}
                <div className="md:col-span-4 flex flex-col items-center justify-center p-space-sm bg-surface-container-lowest rounded-xl shadow-sm">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        className="text-surface-container-high"
                        cx="50"
                        cy="50"
                        fill="transparent"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="9"
                      ></circle>
                      <circle
                        className="text-secondary transition-all duration-1000"
                        cx="50"
                        cy="50"
                        fill="transparent"
                        r="40"
                        stroke="currentColor"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 - (251.2 * selectedPatient.reliefPct) / 100}
                        strokeLinecap="round"
                        strokeWidth="9"
                      ></circle>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-headline-lg text-headline-lg font-bold text-primary">{selectedPatient.reliefPct}%</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Relief Index</span>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold mt-1">Excellent Recovery Rate</span>
                </div>

                {/* Comparative Metric Details */}
                <div className="md:col-span-8 flex flex-col gap-space-sm">
                  {/* VAS Slider Progress */}
                  <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col gap-space-xs">
                    <div className="flex justify-between items-center text-label-sm font-label-sm">
                      <span className="text-on-surface-variant">Visual Analog Scale (VAS) Sciatic Pain Tracker:</span>
                      <span className="font-bold text-primary">
                        Baseline {selectedPatient.vasBaseline}/10 → Current {currentVas}/10
                      </span>
                    </div>
                    {/* Interactive Slider */}
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.5"
                      value={currentVas}
                      onChange={(e) => setCurrentVas(parseFloat(e.target.value))}
                      className="w-full accent-secondary cursor-pointer"
                    />
                    <div className="flex justify-between text-label-sm font-label-sm text-outline">
                      <span>0 (Zero Pain)</span>
                      <span>5 (Moderate)</span>
                      <span>10 (Severe Intractable)</span>
                    </div>
                  </div>

                  {/* Functional Assessment Findings */}
                  <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm grid grid-cols-2 gap-space-sm">
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block">Straight-Leg Raise (SLR)</span>
                      <span className="font-label-lg text-label-lg font-bold text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                        {selectedPatient.slr}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Baseline: {selectedPatient.slrBaseline}</span>
                    </div>
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant block">Lumbar Flexibility & Gait</span>
                      <span className="font-label-lg text-label-lg font-bold text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                        {selectedPatient.gait}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Zero antalgic listing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Classical Ayurvedic Vital & Physiological Markers */}
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[22px]">spa</span>
                <span className="font-headline-sm text-headline-sm text-primary font-semibold">
                  2. Classical Ayurvedic Vital & Physiological Markers
                </span>
              </div>

              {/* Agni Status Assessment (Selectable Pills) */}
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md text-label-md text-primary font-semibold">
                  Agni Status Assessment (Digestive Fire):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-xs">
                  {[
                    { key: 'manda', label: 'Manda Agni (Sluggish)' },
                    { key: 'tikshna', label: 'Tikshna Agni (Intense)' },
                    { key: 'vishama', label: 'Vishama Agni (Irregular)' },
                    { key: 'sama', label: 'Sama Agni (Optimal)' },
                  ].map(item => (
                    <button
                      key={item.key}
                      onClick={() => setActiveAgni(item.key)}
                      type="button"
                      className={`py-space-xs px-space-sm rounded-lg text-center font-label-sm text-label-sm font-semibold transition-all flex items-center justify-center gap-1 ${
                        activeAgni === item.key
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      {activeAgni === item.key && (
                        <span className="material-symbols-outlined text-[14px] text-on-tertiary-container">star</span>
                      )}
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Kostha & Sleep Quality Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-primary font-label-md text-label-md font-semibold">
                    <span className="material-symbols-outlined text-[18px] text-secondary">water_drop</span>
                    Kostha & Bowel Evacuation Pattern
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Regular, soft, non-scybalous evacuation daily at sunrise (<em>Sahaja Pravritti</em>). Purisha pariksha shows no unprocessed Ama mucus.
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                      Madhyama Kostha Restored
                    </span>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-primary font-label-md text-label-md font-semibold">
                    <span className="material-symbols-outlined text-[18px] text-secondary">bedtime</span>
                    Sleep Architecture & Manas Disposition
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    Sustained 7 hours unfragmented sleep (<em>Nidra Vega</em> uninterrupted). Mental calmness with Sattva predominance; lumbar dread eradicated.
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                      Sattva Guna Predominant
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Paschat-Karma Samsarjana Krama (Dietetic Transition Phase) */}
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary text-[22px]">restaurant</span>
                  <span className="font-headline-sm text-headline-sm text-primary font-semibold">
                    3. Paschat-Karma Samsarjana Krama (Dietetic Phase)
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Step 4 of 6 Completed</span>
              </div>

              {/* Current Stage Banner */}
              <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
                <div className="flex items-center gap-space-xs">
                  <span className="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">soup_kitchen</span>
                  </span>
                  <div>
                    <span className="font-label-md text-label-md text-primary font-bold block">
                      Peya-Vilepi Completed → Transitioning to Yusha & Mamsa Rasa
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Nourishing green gram soups tempered with ghee, cumin & dry ginger.
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                  Days 2–4 Protocol
                </span>
              </div>

              {/* Compliance Checklist */}
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                  Prescribed Adherence Verification:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xs">
                  <label className="flex items-center gap-2 p-space-xs rounded bg-surface-container-lowest cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietChecks.ushnodaka}
                      onChange={(e) => setDietChecks(prev => ({ ...prev, ushnodaka: e.target.checked }))}
                      className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">Ushnodaka (Warm Boiled Water)</span>
                  </label>
                  <label className="flex items-center gap-2 p-space-xs rounded bg-surface-container-lowest cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietChecks.noCold}
                      onChange={(e) => setDietChecks(prev => ({ ...prev, noCold: e.target.checked }))}
                      className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">Avoidance of Cold/Raw Foods</span>
                  </label>
                  <label className="flex items-center gap-2 p-space-xs rounded bg-surface-container-lowest cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietChecks.noAC}
                      onChange={(e) => setDietChecks(prev => ({ ...prev, noAC: e.target.checked }))}
                      className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">Zero Direct Air-Conditioning</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Section 4: Rasayana (Rejuvenation & Nourishment) Prescription */}
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-on-tertiary-container text-[22px]">medication</span>
                  <span className="font-headline-sm text-headline-sm text-primary font-semibold">
                    4. Rasayana (Nourishment & Rejuvenation) Regimen
                  </span>
                </div>
                <button
                  onClick={() => alert('Dosage modification unlocked for certified Vaidya.')}
                  className="text-secondary hover:text-primary font-label-sm text-label-sm font-semibold flex items-center gap-1"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">edit_note</span>
                  Modify Dosages
                </button>
              </div>

              {/* Prescription Cards */}
              <div className="grid grid-cols-1 gap-space-xs">
                <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center font-bold text-label-sm text-primary">1</span>
                    <div>
                      <span className="font-label-lg text-label-lg font-bold text-primary">Ashwagandha Lehyam</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant block">
                        10g twice daily with warm cow's milk post-prandial • Nourishes Majja and Asthi Dhatu.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs self-start md:self-auto">
                    <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm">60 Days Supply</span>
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">Dispensed</span>
                  </div>
                </div>

                <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center font-bold text-label-sm text-primary">2</span>
                    <div>
                      <span className="font-label-lg text-label-lg font-bold text-primary">Balarishta (Fermented Arishta)</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant block">
                        20ml with equal lukewarm water twice daily after lunch and dinner • Neuro-muscular tonic.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs self-start md:self-auto">
                    <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm">450ml × 2</span>
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">Dispensed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Complete & Sign-off CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
              <span className="text-on-surface-variant font-label-sm text-label-sm">
                Next scheduled review: <strong>Day 7 In-Person Follow-Up</strong>
              </span>
              <button
                onClick={handleCompleteConsultation}
                type="button"
                className="w-full sm:w-auto px-space-xl py-3 rounded-xl bg-primary-container hover:bg-secondary text-surface font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Sign & Complete Follow-Up Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
