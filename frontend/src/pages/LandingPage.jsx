import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const therapies = [
    {
      id: 'abhyanga',
      dosha: 'Vata',
      category: 'SNEHANA',
      name: 'Abhyanga',
      sanskrit: 'अभ्यङ्ग',
      duration: '60 min',
      desc: 'Full-body synchronized warm medicated oil anointment. Enhances circulation, pacifies aggravated Vata, softens channels for metabolic waste mobilization.',
      oil: 'Ksheerabala / Dhanwantharam Taila',
      therapists: '2 Therapists (Synchronized)',
      frequency: 'Daily Morning Protocol',
      badge: 'Purva Karma Primary',
      badgeColor: 'text-secondary',
    },
    {
      id: 'swedana',
      dosha: 'Kapha',
      category: 'SUDATION',
      name: 'Bashpa Swedana',
      sanskrit: 'बाष्प स्वेदन',
      duration: '20-30 min',
      desc: 'Full-body herbal medicated steam chamber sudation. Dilates micro-channels (Srotas), liquifying deep Ama to assist systemic elimination.',
      oil: 'Dashamoola, Nirgundi & Eranda',
      therapists: 'Teakwood Herbal Chamber',
      frequency: 'Strictly Post-Abhyanga',
      badge: 'Srotas Cleanser',
      badgeColor: 'text-secondary',
    },
    {
      id: 'virechana',
      dosha: 'Pitta',
      category: 'PRADHANA',
      name: 'Virechana Karma',
      sanskrit: 'विरेचन कर्म',
      duration: 'Full Day',
      desc: 'Controlled therapeutic purgation expelling metabolic toxins from the liver and gallbladder. Gold-standard protocol for severe Pitta conditions.',
      oil: 'Trivrit Lehyam / Avipattikar',
      therapists: 'Hourly Vaidya Vital Pulse',
      frequency: 'Samsarjana Krama (3-7 days)',
      badge: 'Vaidya Lock Req.',
      badgeColor: 'text-error',
    },
    {
      id: 'basti',
      dosha: 'Vata',
      category: 'PRADHANA',
      name: 'Basti Chikitsa',
      sanskrit: 'बस्ति चिकित्सा',
      duration: '8/16/30 Krama',
      desc: 'The half-treatment of Ayurveda. Alternating cycles of Sneha (unctuous oil) and Niruha (decoction) enemas to rejuvenate systemic neuromuscular health.',
      oil: 'Yoga, Kala, or Karma Basti',
      therapists: 'Fresh Honey, Rock Salt, Kalka',
      frequency: 'Pratyagamana Digital Timer',
      badge: 'Classical Standard',
      badgeColor: 'text-secondary',
    },
    {
      id: 'nasya',
      dosha: 'Kapha',
      category: 'PRADHANA',
      name: 'Nasya Karma',
      sanskrit: 'नस्य कर्म',
      duration: '30 min',
      desc: 'Intranasal medication administration following localized facial steam and marma point stimulation. Gateway to cranial clarity and sensory revitalisation.',
      oil: 'Anu Tailam / Shadbindu Oil',
      therapists: 'Mukha Abhyanga + Mild Sveda',
      frequency: 'No Direct Air or Cold Water',
      badge: 'ENT & Neuro Focus',
      badgeColor: 'text-secondary',
    },
    {
      id: 'shirodhara',
      dosha: 'Pitta',
      category: 'UPAKARMA',
      name: 'Shirodhara',
      sanskrit: 'शिरोधारा',
      duration: '45 min',
      desc: 'Continuous, gentle rhythmic stream of medicated warm herbal oil poured across the forehead (Ajna Chakra) to harmonize the autonomic nervous system.',
      oil: 'Ksheerabala / Chandanadi Taila',
      therapists: 'Oscillating Bell-Metal Dhara Patra',
      frequency: 'Standard Body Warm (37°C)',
      badge: 'Somatic Calming',
      badgeColor: 'text-secondary',
    },
  ];

  const filteredTherapies =
    activeFilter === 'All'
      ? therapies
      : therapies.filter((t) => t.dosha === activeFilter);

  return (
    <div className="w-full flex flex-col bg-background">
      {/* Hero Section with Layered Botanical Atmosphere */}
      <section className="relative w-full overflow-hidden bg-surface-container-low px-margin py-space-xl md:py-24">
        {/* Ambient Organic Gradients & Watermark Motifs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 right-0 w-[520px] h-[520px] rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-4 left-1/3 w-80 h-80 rounded-full bg-primary-fixed/30 blur-2xl pointer-events-none"></div>

        {/* Decorative Subtle Lotus Mandala Geometry */}
        <div className="absolute right-6 -bottom-10 opacity-10 pointer-events-none hidden lg:block">
          <svg className="text-primary" fill="none" height="420" viewBox="0 0 200 200" width="420">
            <path
              d="M100 20 C110 50, 140 70, 170 80 C140 90, 120 120, 100 170 C80 120, 60 90, 30 80 C60 70, 90 50, 100 20 Z"
              stroke="currentColor"
              strokeWidth="1.5"
            ></path>
            <circle cx="100" cy="100" r="45" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1"></circle>
            <path
              d="M100 50 C105 75, 125 90, 150 100 C125 110, 110 130, 100 150 C90 130, 75 110, 50 100 C75 90, 95 75, 100 50 Z"
              stroke="currentColor"
              strokeWidth="1"
            ></path>
          </svg>
        </div>

        <div className="relative max-w-[1440px] mx-auto flex flex-col items-center text-center">
          {/* Clinical Credential Pill */}
          <div className="inline-flex items-center gap-space-xs bg-surface-container-lowest shadow-sm px-space-md py-1.5 rounded-full mb-space-md">
            <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
            <span className="font-label-md text-label-md text-primary font-semibold uppercase tracking-wider">
              NABH & AYUSH Digital Standards Aligned
            </span>
            <span className="text-outline-variant font-label-md text-label-md">•</span>
            <span className="font-label-sm text-label-sm text-secondary font-medium">v4.2 Certified Suite</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-headline-xl text-headline-xl text-primary max-w-4xl tracking-tight leading-tight mb-space-md text-3xl sm:text-4xl md:text-5xl font-bold">
            Harmonizing <span className="text-on-tertiary-container italic font-medium">Ancient Healing</span> with Precision Clinical Scheduling
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-space-lg leading-relaxed text-base sm:text-lg">
            The complete clinical operating system for Ayurvedic hospitals, Panchakarma centers, and classical Vaidyas. Experience conflict-free dharas, dynamic therapist room matrices, and authentic Chikitsa protocol governance.
          </p>

          {/* Action Triggers */}
          <div className="flex flex-wrap items-center justify-center gap-space-md mb-space-xl">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-space-xs bg-primary text-on-primary hover:bg-secondary px-space-lg py-3 rounded-xl font-label-lg text-label-lg transition-all shadow-md hover:shadow-lg active:scale-[0.99]"
            >
              <span className="material-symbols-outlined text-[20px]">spa</span>
              <span>Get Started — Enter Portal</span>
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-space-xs bg-surface-container-lowest text-primary hover:bg-surface-container px-space-lg py-3 rounded-xl font-label-lg text-label-lg transition-all shadow-sm hover:shadow"
            >
              <span className="material-symbols-outlined text-[20px] text-on-tertiary-container">badge</span>
              <span>Clinical Staff Login</span>
            </Link>
            <a
              href="#therapies"
              className="inline-flex items-center gap-space-xs bg-surface-container-lowest/60 text-on-surface-variant hover:bg-surface-container px-space-md py-3 rounded-xl font-label-lg text-label-lg transition-all shadow-sm hover:shadow"
            >
              <span className="material-symbols-outlined text-[20px] text-secondary">local_pharmacy</span>
              <span>Protocols</span>
            </a>
          </div>

          {/* Clinical Vital Metrics Strip */}
          <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-space-sm bg-surface-container-lowest/80 backdrop-blur-md rounded-xl p-space-md shadow-sm">
            <div className="flex flex-col text-left px-space-sm py-space-xs">
              <span className="font-headline-md text-headline-md text-primary font-bold text-2xl">100%</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Vaidya-in-the-Loop</span>
              <span className="font-body-sm text-body-sm text-secondary">Zero unchecked auto-actions</span>
            </div>
            <div className="flex flex-col text-left px-space-sm py-space-xs">
              <span className="font-headline-md text-headline-md text-primary font-bold text-2xl">0 mins</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Droni Collisions</span>
              <span className="font-body-sm text-body-sm text-secondary">Algorithmic room lock</span>
            </div>
            <div className="flex flex-col text-left px-space-sm py-space-xs">
              <span className="font-headline-md text-headline-md text-primary font-bold text-2xl">48+</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Classical Tailas</span>
              <span className="font-body-sm text-body-sm text-secondary">Live dispensary batching</span>
            </div>
            <div className="flex flex-col text-left px-space-sm py-space-xs">
              <span className="font-headline-md text-headline-md text-primary font-bold text-2xl">NABH</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Accreditation Ready</span>
              <span className="font-body-sm text-body-sm text-secondary">Pre-built clinical audit</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Trust Badges Banner */}
      <section className="w-full bg-surface-container-highest/60 py-space-lg">
        <div className="max-w-[1440px] mx-auto px-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[22px]">verified_user</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-lg text-label-lg text-primary font-semibold">Physician-in-the-Loop</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Every Panchakarma phase signed off exclusively by certified Vaidya.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-secondary text-[22px]">calendar_view_week</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-lg text-label-lg text-primary font-semibold">Conflict-Free Scheduling</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Droni tables, steam chambers, & dual-therapist sync guarded automatically.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[22px]">science</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-lg text-label-lg text-primary font-semibold">Medicated Oil Ledger</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Batch-tracked Thailam, Kashayam decoctions, and Ghrita consumption logs.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[22px]">health_and_safety</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-lg text-label-lg text-primary font-semibold">NABH & AYUSH Digital</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Compliant electronic health dossiers tailored for classical hospitals.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Classical Therapies Protocol Directory */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-space-xl" id="therapies">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
          <div className="flex flex-col max-w-xl">
            <div className="flex items-center gap-space-xs mb-space-xs">
              <span className="material-symbols-outlined text-on-tertiary-container text-[18px]">spa</span>
              <span className="font-label-sm text-label-sm text-on-tertiary-container uppercase tracking-wider font-semibold">
                Chikitsa Standardized Protocols
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary font-semibold text-2xl md:text-3xl">
              Classical Panchakarma & Upakarma Matrix
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              Pre-parameterized clinical sessions configured with dosha indications, oil requirements, therapist counts, and rest intervals.
            </p>
          </div>

          {/* Quick Dosha Protocol Filter Tabs */}
          <div className="flex items-center gap-space-xs bg-surface-container rounded-lg p-1 mt-space-md md:mt-0">
            {['All', 'Vata', 'Pitta', 'Kapha'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-space-sm py-1 rounded font-label-md text-label-md transition-colors ${
                  activeFilter === tab
                    ? 'bg-surface-container-lowest text-primary font-medium shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-lowest/50'
                }`}
              >
                {tab === 'All' ? 'All Protocols' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Therapy Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {filteredTherapies.map((t) => (
            <div
              key={t.id}
              className="bg-surface-container-lowest rounded-xl p-space-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group border border-outline-variant/30"
            >
              <div>
                <div className="flex items-start justify-between mb-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="font-label-sm text-label-sm text-primary font-semibold px-2 py-0.5 rounded-full bg-secondary-fixed">
                      {t.category}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-tertiary-container bg-tertiary-fixed/40 px-2 py-0.5 rounded-full">
                      {t.dosha} Balancing
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-outline flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">schedule</span> {t.duration}
                  </span>
                </div>

                <div className="flex items-baseline gap-space-xs mb-1">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors text-xl font-bold">
                    {t.name}
                  </h3>
                  <span className="font-body-sm text-body-sm text-outline italic">{t.sanskrit}</span>
                </div>

                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                  {t.desc}
                </p>

                {/* Specifications Matrix */}
                <div className="bg-surface-container-low rounded-lg p-space-sm space-y-1.5 mb-space-md text-body-sm font-body-sm">
                  <div className="flex items-center justify-between text-on-surface-variant">
                    <span>Formula:</span>
                    <span className="font-medium text-primary text-right">{t.oil}</span>
                  </div>
                  <div className="flex items-center justify-between text-on-surface-variant">
                    <span>Apparatus / Crew:</span>
                    <span className="font-medium text-primary text-right">{t.therapists}</span>
                  </div>
                  <div className="flex items-center justify-between text-on-surface-variant">
                    <span>Interval:</span>
                    <span className="font-medium text-primary text-right">{t.frequency}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-space-xs border-t border-outline-variant/20">
                <span className={`font-label-sm text-label-sm ${t.badgeColor} flex items-center gap-1 font-medium`}>
                  <span className="material-symbols-outlined text-[16px]">verified</span> {t.badge}
                </span>
                <Link
                  to="/treatment-plans"
                  className="font-label-md text-label-md text-on-tertiary-container hover:text-primary transition-colors flex items-center gap-0.5 font-semibold"
                >
                  Configure Regimen <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Clinical Governance Showcase */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-7 bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm text-primary">
                <div className="w-12 h-12 rounded-xl bg-primary-container text-surface flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[28px]">spa</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md font-bold text-xl">The 5-Stage Authentic Panchakarma Cycle</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Standardized Clinical Flow adhering to Samhita Chikitsa</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-sm">
                <div className="p-space-sm bg-surface-container-low rounded-xl flex items-start gap-space-xs">
                  <span className="w-7 h-7 rounded-lg bg-primary-container text-surface flex items-center justify-center text-xs font-bold shrink-0">1</span>
                  <div>
                    <strong className="block text-primary font-semibold text-sm">Rogi Pariksha</strong>
                    <span className="text-xs text-on-surface-variant">Prakriti, Vikriti, Agni & Nadi Assessment</span>
                  </div>
                </div>
                <div className="p-space-sm bg-surface-container-low rounded-xl flex items-start gap-space-xs">
                  <span className="w-7 h-7 rounded-lg bg-primary-container text-surface flex items-center justify-center text-xs font-bold shrink-0">2</span>
                  <div>
                    <strong className="block text-primary font-semibold text-sm">Purva Karma</strong>
                    <span className="text-xs text-on-surface-variant">Snehana & Swedana Dosha Liquefaction</span>
                  </div>
                </div>
                <div className="p-space-sm bg-surface-container-low rounded-xl flex items-start gap-space-xs">
                  <span className="w-7 h-7 rounded-lg bg-primary-container text-surface flex items-center justify-center text-xs font-bold shrink-0">3</span>
                  <div>
                    <strong className="block text-primary font-semibold text-sm">Pradhana Karma</strong>
                    <span className="text-xs text-on-surface-variant">Virechana, Basti or Nasya Elimination</span>
                  </div>
                </div>
                <div className="p-space-sm bg-surface-container-low rounded-xl flex items-start gap-space-xs">
                  <span className="w-7 h-7 rounded-lg bg-primary-container text-surface flex items-center justify-center text-xs font-bold shrink-0">4</span>
                  <div>
                    <strong className="block text-primary font-semibold text-sm">Paschat Karma</strong>
                    <span className="text-xs text-on-surface-variant">Samsarjana Krama Diet & Digestive Reboot</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-space-xs text-on-tertiary-container font-label-sm text-label-sm uppercase tracking-wider font-semibold mb-space-xs">
                <span className="material-symbols-outlined text-[18px]">verified</span> Real-time Clinical Governance
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary font-semibold leading-tight mb-space-md text-2xl lg:text-3xl">
                Architected for the Sacred Rhythm of Panchakarma
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
                Generic hospital ERPs fail because classical therapies aren't 15-minute consultations. They are 21-day physiological cycles requiring synchronized droni preparation, medicated oil warm-up timers, and strict dietary Samsarjana krama adherence.
              </p>
              <ul className="space-y-space-sm mb-space-lg">
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined text-secondary mt-0.5 text-[20px]">check_circle</span>
                  <span className="font-body-md text-body-md text-on-surface">
                    <strong>Therapist Fatigue Balancing:</strong> Monitors daily Abhyanga workload to protect therapist stamina and patient touch quality.
                  </span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined text-secondary mt-0.5 text-[20px]">check_circle</span>
                  <span className="font-body-md text-body-md text-on-surface">
                    <strong>Non-Autonomous Mandate:</strong> The software never prescribes or alters sequences without licensed Vaidya authorization.
                  </span>
                </li>
              </ul>
              <div>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-space-xs bg-primary text-on-primary hover:bg-secondary px-space-lg py-3 rounded-xl font-label-lg text-label-lg transition-all shadow-md"
                >
                  <span>Enter Clinical Sanctuary Portal</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="w-full bg-primary-container text-surface py-space-xl px-margin text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <span className="material-symbols-outlined text-[44px] text-on-tertiary-container mb-space-xs">spa</span>
          <h2 className="font-headline-xl text-headline-xl text-surface font-bold text-3xl md:text-4xl mb-space-xs">
            Ready to Modernize Your Panchakarma Center?
          </h2>
          <p className="font-body-lg text-body-lg text-on-primary-container mb-space-lg max-w-xl">
            Coordinate physicians, therapy chambers, therapists, and herbal botanical dispensaries seamlessly under certified AYUSH standards.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-space-xs bg-on-tertiary-container hover:bg-on-tertiary-container/90 text-surface font-label-lg text-label-lg px-space-xl py-3.5 rounded-xl shadow-lg transition-all"
          >
            <span>Launch Clinical Sanctuary Dashboard</span>
            <span className="material-symbols-outlined text-[20px]">dashboard</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
