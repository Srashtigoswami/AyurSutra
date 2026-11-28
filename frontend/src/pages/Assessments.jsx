import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Assessments() {
  const [vataScore, setVataScore] = useState(52);
  const [pittaScore, setPittaScore] = useState(34);
  const [kaphaScore, setKaphaScore] = useState(14);
  const [authorized, setAuthorized] = useState(false);

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Top Assessment Control & Patient Dossier Header */}
      <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-space-md border border-outline-variant/30">
        <div className="flex items-start sm:items-center gap-space-md">
          <div className="w-14 h-14 rounded-xl bg-secondary-container/60 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-secondary text-[32px]">clinical_notes</span>
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="font-headline-md text-headline-md text-primary font-semibold text-xl">Arun Menon</span>
              <span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-space-xs py-0.5 rounded-full font-medium">AYS-00104</span>
              <span className="font-label-sm text-label-sm bg-secondary-container text-on-secondary-container px-space-xs py-0.5 rounded-full font-semibold">In-Clinic Evaluation</span>
            </div>
            <div className="flex flex-wrap items-center gap-space-md mt-space-xs text-on-surface-variant font-body-sm text-body-sm">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-outline">event</span>
                Oct 24, 2026 • 10:45 IST
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-outline">person_outline</span>
                Assessing Vaidya: <strong className="text-on-surface font-semibold ml-0.5">Dr. Vaidya K. Sreedhar</strong> (Chief Physician)
              </span>
              <span className="inline-flex items-center gap-1 bg-secondary-container/40 text-on-secondary-container px-2 py-0.5 rounded-full font-label-sm text-label-sm font-medium">
                <span className="material-symbols-outlined text-[14px] text-secondary">verified</span>
                Digital Signature Verified
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-space-sm self-start lg:self-center">
          <div className="flex flex-col text-right">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">Clinical Protocol</span>
            <span className="font-label-lg text-label-lg text-primary font-semibold">NABH Panchakarma v4.2</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-tertiary-container shadow-sm">
            <span className="material-symbols-outlined text-[22px]">spa</span>
          </div>
        </div>
      </div>

      {/* 2-Column Clinical Assessment Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* LEFT COLUMN: Prakriti (Constitutional Archetype) */}
        <div className="lg:col-span-6 flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
            <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/20">
              <div className="flex items-center gap-space-sm">
                <span className="w-2.5 h-6 rounded-full bg-on-tertiary-container"></span>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-semibold text-lg">Prakriti Nirupana</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Congenital Constitutional Matrix (Genotypic Baseline)</p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-on-tertiary-container/15 text-tertiary-container px-space-sm py-1 rounded-full font-semibold">
                Dwandwaja: Vata-Pitta Prakriti
              </span>
            </div>

            {/* Dosha Breakdown Matrix */}
            <div className="bg-surface-container-low/70 rounded-xl p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md">
              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 160 160">
                  <circle className="stroke-surface-container-highest" cx="80" cy="80" fill="none" r="62" strokeWidth="14"></circle>
                  <circle cx="80" cy="80" fill="none" r="62" stroke="#243326" strokeDasharray="202.6 389.5" strokeLinecap="round" strokeWidth="14"></circle>
                  <circle cx="80" cy="80" fill="none" r="62" stroke="#bb8f60" strokeDasharray="132.4 389.5" strokeDashoffset="-202.6" strokeLinecap="round" strokeWidth="14"></circle>
                  <circle cx="80" cy="80" fill="none" r="62" stroke="#6B8F71" strokeDasharray="54.5 389.5" strokeDashoffset="-335" strokeLinecap="round" strokeWidth="14"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">{vataScore}%</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Vata Lead</span>
                </div>
              </div>

              <div className="flex flex-col gap-space-sm w-full">
                {/* Vata */}
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="flex items-center justify-between font-label-md text-label-md font-semibold text-primary">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                      Vata (Air & Space)
                    </span>
                    <span className="text-primary font-bold">{vataScore}%</span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-primary-container h-full rounded-full" style={{ width: `${vataScore}%` }}></div>
                  </div>
                  <span className="font-body-sm text-body-sm text-outline mt-1 block text-xs">Chala, Sheeta, Rooksha dominance</span>
                </div>

                {/* Pitta */}
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="flex items-center justify-between font-label-md text-label-md font-semibold text-tertiary-container">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-on-tertiary-container"></span>
                      Pitta (Fire & Water)
                    </span>
                    <span className="text-tertiary-container font-bold">{pittaScore}%</span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-on-tertiary-container h-full rounded-full" style={{ width: `${pittaScore}%` }}></div>
                  </div>
                  <span className="font-body-sm text-body-sm text-outline mt-1 block text-xs">Ushna, Teekshna, Laghu moderate</span>
                </div>

                {/* Kapha */}
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="flex items-center justify-between font-label-md text-label-md font-semibold text-secondary">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-secondary"></span>
                      Kapha (Earth & Water)
                    </span>
                    <span className="text-secondary font-bold">{kaphaScore}%</span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-secondary h-full rounded-full" style={{ width: `${kaphaScore}%` }}></div>
                  </div>
                  <span className="font-body-sm text-body-sm text-outline mt-1 block text-xs">Guru, Snigdha, Manda subordinate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Vikriti & Nadi Examination */}
        <div className="lg:col-span-6 flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
            <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/20">
              <div className="flex items-center gap-space-sm">
                <span className="w-2.5 h-6 rounded-full bg-error"></span>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-semibold text-lg">Vikriti Pariksha (Pathological Imbalance)</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Active Morbid Doshic Aggravation (Sthanasamsraya)</p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-error-container text-on-error-container px-space-sm py-1 rounded-full font-semibold">
                High Vata Aggravation
              </span>
            </div>

            {/* Clinical Nadi Pulse & Examination */}
            <div className="space-y-space-sm">
              <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <strong className="text-primary text-sm font-semibold">Nadi Gati (Pulse Dynamics)</strong>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-surface-container-highest">Mandooki-Sarpa Gati</span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  Irregular erratic pulse with sharp transient spikes under index/middle fingers indicating Vata-Pitta involvement.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <strong className="text-primary text-sm font-semibold">Jihva (Tongue Examination)</strong>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800">Saama Jihva (Ama Plaque)</span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  Whitish thick coating in posterior third confirming endotoxins (Ama) in the gastrointestinal tract and colon.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <strong className="text-primary text-sm font-semibold">Agni Bala (Digestive Capacity)</strong>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-surface-container-highest">Vishamagni (Erratic)</span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  Variable hunger cycles and abdominal distension requiring Deepana-Pachana prior to Snehapana.
                </p>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-4 flex items-center justify-between border-t border-outline-variant/20">
              <span className="text-xs text-on-surface-variant">
                {authorized ? '✓ Authorized & Locked for Regimen' : 'Pending Vaidya Authorization'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAuthorized(true)}
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                >
                  {authorized ? 'Assessment Approved' : 'Authorize & Sign Assessment'}
                </button>
                <Link
                  to="/treatment-plans"
                  className="px-4 py-2 bg-on-tertiary-container text-surface rounded-lg text-sm font-medium hover:bg-on-tertiary-container/90 transition-colors"
                >
                  Build Regimen &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
