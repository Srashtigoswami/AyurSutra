import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TherapySchedule() {
  const [activeRoomFilter, setActiveRoomFilter] = useState('ALL');
  const [showConflictPanel, setShowConflictPanel] = useState(false);
  const [resolved, setResolved] = useState(false);

  const timeSlots = [
    {
      time: '08:00 AM',
      room1: {
        patient: 'Ananya Sharma',
        id: 'AYS-00104',
        procedure: 'Sarvanga Abhyanga',
        tailam: 'Dhanwantharam Taila',
        therapists: 'Manoj & Suresh',
        status: 'In Progress',
        color: 'bg-secondary-container/80 border-secondary text-primary',
      },
      room2: null,
      room3: {
        patient: 'Meenakshi Iyer',
        id: 'AYS-00112',
        procedure: 'Bashpa Swedana',
        tailam: 'Dashamoola Steam',
        therapists: 'Lakshmi & Deepa',
        status: 'Scheduled',
        color: 'bg-primary-fixed/60 border-primary text-primary',
      },
    },
    {
      time: '09:30 AM',
      room1: null,
      room2: {
        patient: 'Vikramaditya Roy',
        id: 'AYS-00088',
        procedure: 'Takradhara (Conflict Detected)',
        tailam: 'Medicated Buttermilk',
        therapists: 'Rajesh K. & Manoj (Double-Booked)',
        status: 'Conflict',
        color: 'bg-error-container border-error text-on-error-container',
        hasConflict: true,
      },
      room3: null,
    },
    {
      time: '11:00 AM',
      room1: {
        patient: 'Devendra Patel',
        id: 'AYS-00095',
        procedure: 'Kala Basti (Niruha)',
        tailam: 'Erandamooladi Decoction',
        therapists: 'Dr. Vaidya K. & Ramesh',
        status: 'Scheduled',
        color: 'bg-tertiary-fixed/60 border-on-tertiary-container text-tertiary-container',
      },
      room2: {
        patient: 'Kavita Nambiar',
        id: 'AYS-00130',
        procedure: 'Shirodhara',
        tailam: 'Ksheerabala Taila',
        therapists: 'Suma & Priya',
        status: 'Confirmed',
        color: 'bg-secondary-container/80 border-secondary text-primary',
      },
      room3: null,
    },
    {
      time: '02:30 PM',
      room1: {
        patient: 'Siddharth Rao',
        id: 'AYS-00142',
        procedure: 'Patra Pinda Swedana',
        tailam: 'Kottamchukkadi',
        therapists: 'Manoj & Suresh',
        status: 'Scheduled',
        color: 'bg-primary-fixed/60 border-primary text-primary',
      },
      room2: null,
      room3: {
        patient: 'Ananya Sharma',
        id: 'AYS-00104',
        procedure: 'Nadi Sweda (Post-Rest)',
        tailam: 'Nirgundi Decoction',
        therapists: 'Lakshmi',
        status: 'Scheduled',
        color: 'bg-surface-container-high border-outline text-on-surface',
      },
    },
  ];

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Sub-header Clinical Control Matrix (Matching Stitch Screen 8) */}
      <div className="w-full bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
        {/* Date Navigator */}
        <div className="flex flex-wrap items-center gap-space-md">
          <div className="flex items-center bg-surface-container-low rounded-xl px-space-sm py-space-xs gap-space-xs">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <div className="flex items-center gap-space-xs px-2 cursor-pointer">
              <span className="material-symbols-outlined text-secondary text-[20px]">calendar_today</span>
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold text-lg">
                Monday, Oct 24
              </span>
              <span className="font-label-sm text-label-sm text-secondary bg-secondary-container px-2 py-0.5 rounded-full uppercase font-bold text-xs">
                Live Day
              </span>
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-xl bg-surface-container-low text-body-sm font-body-sm text-on-surface-variant text-xs">
            <span className="flex items-center gap-1 text-on-tertiary-container font-medium">
              <span className="material-symbols-outlined text-[16px]">wb_sunny</span> Sharad Ritu (Autumn Cycle)
            </span>
            <span>•</span>
            <span className="text-on-surface">Pitta-Shamana Focus</span>
          </div>
        </div>

        {/* View Switcher & Actions */}
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="flex items-center p-1 bg-surface-container rounded-xl">
            <button className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm text-xs font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">view_agenda</span> Day Matrix
            </button>
            <button className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary text-xs flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">calendar_view_week</span> Week
            </button>
            <button className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary text-xs flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">meeting_room</span> Room View
            </button>
          </div>

          {/* Quick Conflict Alert Pill Trigger */}
          {!resolved ? (
            <button
              onClick={() => setShowConflictPanel(!showConflictPanel)}
              className="flex items-center gap-space-xs bg-error-container text-on-error-container px-3 py-2 rounded-xl text-xs font-semibold shadow-sm animate-pulse"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">warning</span>
              <span>1 Conflict Detected</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 bg-emerald-100 text-emerald-800 px-3 py-2 rounded-xl text-xs font-semibold">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Schedule Conflict-Free</span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex flex-wrap items-center gap-space-xs">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider text-xs mr-1 font-semibold">
            Filter Chamber:
          </span>
          {['ALL', 'Room 1: Droni 1A', 'Room 2: Shirodhara Suite', 'Room 3: Swedana Chamber'].map((room) => (
            <button
              key={room}
              onClick={() => setActiveRoomFilter(room)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeRoomFilter === room
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container border border-outline-variant/30'
              }`}
            >
              {room === 'ALL' ? 'All Rooms (3)' : room}
            </button>
          ))}
        </div>

        <div className="text-xs text-on-surface-variant flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping"></span>
          <span>NABH Oil Sanitization Interval: <strong className="text-primary font-medium">15 min enforced</strong></span>
        </div>
      </div>

      {/* Conflict Resolution Drawer / Banner if open */}
      {showConflictPanel && !resolved && (
        <div className="bg-error-container/30 border-2 border-error rounded-xl p-space-md flex flex-col md:flex-row items-center justify-between gap-space-md animate-fade-in">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-error text-[28px] shrink-0 mt-0.5">error</span>
            <div>
              <strong className="text-on-error-container font-semibold block text-base">
                Conflict Alert: Dual Allocation on Manoj (Therapist) at 09:30 AM
              </strong>
              <p className="text-xs text-on-error-container mt-0.5 max-w-2xl">
                Therapist Manoj is assigned to both Room 1 (Abhyanga Wrap-up) and Room 2 (Takradhara Setup). Classical protocols prohibit split attention during Shirodhara procedures.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setResolved(true);
                setShowConflictPanel(false);
              }}
              className="px-4 py-2 bg-error text-on-error rounded-lg font-semibold text-xs shadow-sm hover:opacity-90"
            >
              Reassign Suresh to Room 2 & Resolve
            </button>
            <button
              onClick={() => setShowConflictPanel(false)}
              className="px-3 py-2 bg-surface-container-lowest text-on-surface rounded-lg text-xs"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Calendar Time Grid (Matching Stitch Screen 8) */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col">
        {/* Rooms Header Row */}
        <div className="grid grid-cols-[100px_1fr_1fr_1fr] bg-surface-container-high/60 border-b border-outline-variant/30 sticky top-0 z-20">
          <div className="p-space-sm flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider text-xs font-bold">
            IST Time
          </div>
          <div className="p-space-sm bg-surface-container-lowest border-l border-outline-variant/20">
            <span className="font-headline-sm text-sm text-primary block font-bold">Room 1: Droni 1A</span>
            <span className="text-xs text-on-surface-variant">Teak Wood • Pradhana Karma</span>
          </div>
          <div className="p-space-sm bg-surface-container-lowest border-l border-outline-variant/20">
            <span className="font-headline-sm text-sm text-primary block font-bold">Room 2: Shirodhara Suite</span>
            <span className="text-xs text-on-surface-variant">Ksheera/Takra Pot • Acoustic Seal</span>
          </div>
          <div className="p-space-sm bg-surface-container-lowest border-l border-outline-variant/20">
            <span className="font-headline-sm text-sm text-primary block font-bold">Room 3: Swedana Chamber</span>
            <span className="text-xs text-on-surface-variant">Herbal Steam • Nadi Yantra</span>
          </div>
        </div>

        {/* Time Rows */}
        <div className="divide-y divide-outline-variant/20">
          {timeSlots.map((slot, sIdx) => (
            <div key={sIdx} className="grid grid-cols-[100px_1fr_1fr_1fr] min-h-[90px] hover:bg-surface-container-low/20 transition-colors">
              <div className="p-3 text-xs font-mono font-semibold text-on-surface-variant flex items-start justify-center border-r border-outline-variant/20">
                {slot.time}
              </div>

              {/* Room 1 */}
              <div className="p-2 border-r border-outline-variant/20">
                {slot.room1 && (
                  <div className={`p-2.5 rounded-lg border text-xs shadow-sm ${slot.room1.color}`}>
                    <strong className="block text-sm font-semibold">{slot.room1.procedure}</strong>
                    <span className="block font-medium">{slot.room1.patient} ({slot.room1.id})</span>
                    <span className="block text-[11px] opacity-80 italic mt-0.5">{slot.room1.tailam}</span>
                    <span className="block text-[11px] font-semibold mt-1">🧘 {slot.room1.therapists}</span>
                  </div>
                )}
              </div>

              {/* Room 2 */}
              <div className="p-2 border-r border-outline-variant/20">
                {slot.room2 && (
                  <div className={`p-2.5 rounded-lg border text-xs shadow-sm ${slot.room2.color}`}>
                    <strong className="block text-sm font-semibold">{slot.room2.procedure}</strong>
                    <span className="block font-medium">{slot.room2.patient} ({slot.room2.id})</span>
                    <span className="block text-[11px] opacity-80 italic mt-0.5">{slot.room2.tailam}</span>
                    <span className="block text-[11px] font-semibold mt-1">
                      {resolved && slot.room2.hasConflict ? '🧘 Rajesh & Suresh (Resolved)' : `🧘 ${slot.room2.therapists}`}
                    </span>
                  </div>
                )}
              </div>

              {/* Room 3 */}
              <div className="p-2">
                {slot.room3 && (
                  <div className={`p-2.5 rounded-lg border text-xs shadow-sm ${slot.room3.color}`}>
                    <strong className="block text-sm font-semibold">{slot.room3.procedure}</strong>
                    <span className="block font-medium">{slot.room3.patient} ({slot.room3.id})</span>
                    <span className="block text-[11px] opacity-80 italic mt-0.5">{slot.room3.tailam}</span>
                    <span className="block text-[11px] font-semibold mt-1">🧘 {slot.room3.therapists}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
