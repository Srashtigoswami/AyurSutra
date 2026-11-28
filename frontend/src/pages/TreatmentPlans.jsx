import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TreatmentPlans() {
  const [currentStage, setCurrentStage] = useState(2); // 2: Pending Sign-Off, 3: Approved
  const [signOffNote, setSignOffNote] = useState('');

  const handleApprove = () => {
    setCurrentStage(3);
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Top Metadata Breadcrumb & Clinical Plan Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-outline-variant/30">
        <div className="flex flex-col md:flex-row md:items-center gap-space-md">
          <div className="w-14 h-14 rounded-xl bg-secondary-container/60 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[32px]">spa</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs flex-wrap">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Clinical Panchakarma Plan</span>
              <span className="font-label-sm text-label-sm text-outline">•</span>
              <span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded text-primary font-medium tracking-wide">TX-2026-0089</span>
              <span className="font-label-sm text-label-sm text-outline">•</span>
              <span className="font-label-sm text-label-sm text-secondary font-medium">AyurSutra Sanctuary Protocol</span>
            </div>
            <div className="flex items-center gap-space-sm mt-1 flex-wrap">
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold text-2xl">Arun Menon</h1>
              <span className="font-label-md text-label-md px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant">AYS-00104</span>
              <span className="font-label-md text-label-md px-2.5 py-0.5 rounded-full bg-tertiary-fixed/40 text-on-tertiary-container font-semibold">Prakriti: Vata-Pitta</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5 text-sm">
              Prescribed Protocol: <strong className="text-primary font-medium">14-Day Vata-Vyadhi Shodhana & Shamana Krama</strong> (Lumbar Radiculopathy Management)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-space-sm self-start lg:self-center">
          <Link
            to="/schedule"
            className="px-space-md py-space-xs rounded-xl bg-primary-container text-surface hover:bg-secondary font-label-lg text-label-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            Allocate Schedule
          </Link>
        </div>
      </div>

      {/* Status Progression Workflow Badge Ribbon */}
      <div className="bg-surface-container-low p-space-md rounded-xl border border-outline-variant/30">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-sm">
          {/* Stage 1 */}
          <div className="flex-1 flex items-center gap-space-sm opacity-55">
            <div className="w-7 h-7 rounded-full bg-outline-variant text-on-surface flex items-center justify-center font-label-sm text-label-sm font-semibold">01</div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline text-xs">Stage 1</span>
              <span className="font-label-lg text-label-lg text-on-surface font-medium text-sm">Drafting</span>
            </div>
            <span className="material-symbols-outlined text-outline ml-auto hidden md:block text-[20px]">chevron_right</span>
          </div>

          {/* Stage 2 */}
          <div className={`flex-1 flex items-center gap-space-sm p-2 rounded-lg ${currentStage === 2 ? 'bg-surface-container-lowest shadow-sm' : 'opacity-40'}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-label-sm text-label-sm font-semibold ${currentStage === 2 ? 'bg-on-tertiary-container text-surface animate-pulse' : 'bg-outline-variant text-on-surface'}`}>02</div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-tertiary-container font-semibold text-xs">Approval</span>
              </div>
              <span className="font-label-lg text-label-lg text-primary font-semibold text-sm">
                {currentStage === 2 ? 'Pending Vaidya Sign-Off' : 'Vaidya Signed'}
              </span>
            </div>
            <span className="material-symbols-outlined text-on-tertiary-container ml-auto hidden md:block text-[20px]">chevron_right</span>
          </div>

          {/* Stage 3 */}
          <div className={`flex-1 flex items-center gap-space-sm p-2 rounded-lg ${currentStage >= 3 ? 'bg-surface-container-lowest shadow-sm' : 'opacity-40'}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-label-sm text-label-sm font-semibold ${currentStage >= 3 ? 'bg-secondary text-surface' : 'bg-outline-variant text-on-surface'}`}>03</div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline text-xs">Stage 3</span>
              <span className="font-label-lg text-label-lg text-on-surface font-semibold text-sm">Approved for Scheduling</span>
            </div>
            <span className="material-symbols-outlined text-outline ml-auto hidden md:block text-[20px]">chevron_right</span>
          </div>

          {/* Stage 4 */}
          <div className="flex-1 flex items-center gap-space-sm opacity-40">
            <div className="w-7 h-7 rounded-full bg-outline-variant text-on-surface flex items-center justify-center font-label-sm text-label-sm font-semibold">04</div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline text-xs">Stage 4</span>
              <span className="font-label-lg text-label-lg text-on-surface text-sm">Active In-Treatment</span>
            </div>
            <span className="material-symbols-outlined text-outline ml-auto hidden md:block text-[20px]">chevron_right</span>
          </div>

          {/* Stage 5 */}
          <div className="flex-1 flex items-center gap-space-sm opacity-40">
            <div className="w-7 h-7 rounded-full bg-outline-variant text-on-surface flex items-center justify-center font-label-sm text-label-sm font-semibold">05</div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline text-xs">Stage 5</span>
              <span className="font-label-lg text-label-lg text-on-surface text-sm">Completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Phase Architecture Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Phase 1: Purva Karma */}
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded font-semibold text-xs">
                Phase 1 • Days 1–3
              </span>
              <span className="material-symbols-outlined text-secondary text-[20px]">waves</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-1 font-bold text-lg">Purva Karma</h3>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium block mb-space-sm text-xs">
              Snehana & Swedana Preparation
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md text-xs">
              Internal oleation and sweat induction to liquefy doshic toxins (Ama) and mobilize them to the alimentary canal.
            </p>
            <div className="space-y-2 mb-space-md">
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Deepana-Pachana:</strong>
                <span>Chitrakadi Vati (2 tabs before food tid)</span>
              </div>
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Abhyanga & Nadi Sweda:</strong>
                <span>Sahacharadi Taila (Full body gentle rhythm, 45m)</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-secondary font-medium flex items-center gap-1 pt-2 border-t border-outline-variant/20">
            <span className="material-symbols-outlined text-[14px]">check_circle</span> Conditioned
          </span>
        </div>

        {/* Phase 2: Pradhana Karma */}
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-tertiary-container bg-tertiary-fixed px-2 py-0.5 rounded font-semibold text-xs">
                Phase 2 • Days 4–11
              </span>
              <span className="material-symbols-outlined text-on-tertiary-container text-[20px]">spa</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-1 font-bold text-lg">Pradhana Karma</h3>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium block mb-space-sm text-xs">
              Kala Basti Sequence (16 Enemas)
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md text-xs">
              Core elimination protocol for deep-seated Vata vyadhi. Alternates Anuvasana unctuous oil with Niruha decoction.
            </p>
            <div className="space-y-2 mb-space-md">
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Anuvasana Basti (60ml):</strong>
                <span>Mahanarayana Taila + Sahacharadi Taila</span>
              </div>
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Kashaya Basti (450ml):</strong>
                <span>Erandamooladi Decoction + Madhu + Saindhava</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-on-tertiary-container font-medium flex items-center gap-1 pt-2 border-t border-outline-variant/20">
            <span className="material-symbols-outlined text-[14px]">lock_clock</span> Awaiting Sign-Off
          </span>
        </div>

        {/* Phase 3: Paschat Karma */}
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary bg-primary-fixed px-2 py-0.5 rounded font-semibold text-xs">
                Phase 3 • Days 12–14
              </span>
              <span className="material-symbols-outlined text-primary text-[20px]">psychiatry</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-1 font-bold text-lg">Paschat Karma</h3>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium block mb-space-sm text-xs">
              Samsarjana Krama & Rasayana
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md text-xs">
              Post-procedural dietary gradation to reignite metabolic digestive fire (Agni) and neuro-muscular tissue nourishment.
            </p>
            <div className="space-y-2 mb-space-md">
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Agni Reboot:</strong>
                <span>Peya, Vilepi, Mudga Yusha dietary progression</span>
              </div>
              <div className="bg-surface-container-low p-2 rounded-lg text-xs">
                <strong className="block text-primary">Rasayana Formulation:</strong>
                <span>Bala-Ashwagandha Ghrita (1 tsp empty stomach)</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-outline font-medium flex items-center gap-1 pt-2 border-t border-outline-variant/20">
            <span className="material-symbols-outlined text-[14px]">schedule</span> Post-Basti Phase
          </span>
        </div>
      </div>

      {/* Physician Sign-Off Action Card */}
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border-2 border-on-tertiary-container/30 flex flex-col md:flex-row items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
            <span className="material-symbols-outlined text-[28px]">verified_user</span>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-bold text-lg">
              Physician Authorization & Digital Signature Mandate
            </h3>
            <p className="text-xs text-on-surface-variant max-w-xl">
              Per AyurSutra clinical governance rules, only licensed Ayurvedic Vaidyas can authorize Panchakarma regimens. Therapists cannot schedule appointments until physician approval is granted.
            </p>
          </div>
        </div>

        <div>
          {currentStage < 3 ? (
            <button
              onClick={handleApprove}
              className="px-6 py-3 bg-primary text-on-primary hover:bg-secondary rounded-xl font-medium text-sm shadow-md transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">draw</span>
              <span>Sign & Approve Regimen</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl font-medium text-sm">
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span>Approved by Dr. Vaidya K. Sreedhar</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
