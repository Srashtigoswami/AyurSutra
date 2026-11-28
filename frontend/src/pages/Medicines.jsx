import React, { useState } from 'react';

const INITIAL_MEDICINES = [
  {
    id: 'med-1',
    name: 'Sahacharadi Taila',
    category: 'tailas',
    subtext: '101 Avartana • Taila (Medicated Oil)',
    batchId: 'SHT-2024-09',
    stock: 1450,
    minStock: 2000,
    unit: 'ml',
    percentage: 27,
    status: 'CRITICAL',
    dailyBurn: '450 ml/day',
    expiry: '14 Aug 2026',
    supplier: 'Arya Vaidya Sala',
    lotStatus: 'GMP Lot Verified',
  },
  {
    id: 'med-2',
    name: 'Mahanarayana Taila',
    category: 'tailas',
    subtext: 'Classical Taila • Abhyanga & Kati Basti',
    batchId: 'MNT-2024-03',
    stock: 2800,
    minStock: 3000,
    unit: 'ml',
    percentage: 45,
    status: 'WARNING',
    dailyBurn: '800 ml/day',
    expiry: '10 Dec 2025',
    supplier: 'In-House Rasashala',
    lotStatus: 'Internal Batch',
  },
  {
    id: 'med-3',
    name: 'Guggulutiktaka Ghrita',
    category: 'ghritas',
    subtext: 'Medicated Ghee • Snehapana Protocol',
    batchId: 'GTG-2023-11',
    stock: 4200,
    minStock: 1500,
    unit: 'gm',
    percentage: 72,
    status: 'EXPIRING_SOON',
    statusLabel: '24 DAYS LEFT',
    dailyBurn: '350 gm/day',
    expiry: '18 Nov 2024',
    supplier: 'Vaidyaratnam',
    lotStatus: 'Classical Purity',
  },
  {
    id: 'med-4',
    name: 'Dashamoola Kwatha Churna',
    category: 'churnas',
    subtext: 'Ten Roots Coarse Churna • Swedana Decoctions',
    batchId: 'DMK-2024-18',
    stock: 14.5,
    minStock: 5.0,
    unit: 'kg',
    percentage: 85,
    status: 'OPTIMAL',
    dailyBurn: '2.0 kg/day',
    expiry: '05 Jun 2026',
    supplier: 'In-House Herbarium',
    lotStatus: 'Sun Dried Batch',
  },
  {
    id: 'med-5',
    name: 'Ksheerabala Taila',
    category: 'tailas',
    subtext: '101 Avartana • Shirodhara & Nasya Grade',
    batchId: 'KBT-2024-07',
    stock: 6800,
    minStock: 2500,
    unit: 'ml',
    percentage: 90,
    status: 'OPTIMAL',
    dailyBurn: '1,200 ml/day',
    expiry: '22 Jan 2027',
    supplier: 'Arya Vaidya Sala',
    lotStatus: 'NABH Stamped',
  },
  {
    id: 'med-6',
    name: 'Dhanwantharam 101 Capsules',
    category: 'asava',
    subtext: 'Soft Gel Vati • Post-Karma Vata Shanti',
    batchId: 'DHC-2024-01',
    stock: 180,
    minStock: 500,
    unit: 'caps',
    percentage: 36,
    status: 'CRITICAL',
    dailyBurn: '60 caps/day',
    expiry: '30 Sep 2026',
    supplier: 'Vaidyaratnam',
    lotStatus: 'Hermetically Sealed',
  },
  {
    id: 'med-7',
    name: 'Amruthotharam Kashayam',
    category: 'kashayas',
    subtext: 'Pachana Kashaya • Jwara & Pitta Shanti',
    batchId: 'AOK-2024-12',
    stock: 5200,
    minStock: 3000,
    unit: 'ml',
    percentage: 80,
    status: 'OPTIMAL',
    dailyBurn: '650 ml/day',
    expiry: '14 May 2026',
    supplier: 'Arya Vaidya Sala',
    lotStatus: 'GMP Lot Verified',
  },
  {
    id: 'med-8',
    name: 'Triphala Churna Mahasindhu',
    category: 'churnas',
    subtext: 'Haritaki, Bibhitaki & Amalaki • Anulomana',
    batchId: 'TPC-2024-05',
    stock: 8.2,
    minStock: 4.0,
    unit: 'kg',
    percentage: 78,
    status: 'OPTIMAL',
    dailyBurn: '1.2 kg/day',
    expiry: '19 Oct 2026',
    supplier: 'In-House Herbarium',
    lotStatus: 'Tri-Dosha Pure',
  },
];

export default function Medicines() {
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [supplierFilter, setSupplierFilter] = useState('all');
  const [movementType, setMovementType] = useState('dispense'); // 'dispense' or 'receipt'
  
  // Movement form state
  const [selectedMedId, setSelectedMedId] = useState('med-1');
  const [movementQty, setMovementQty] = useState('350');
  const [movementUnit, setMovementUnit] = useState('ml');
  const [patientKarma, setPatientKarma] = useState('Arun Menon (AYS-00104) — Kati Basti Treatment');
  const [toastMessage, setToastMessage] = useState(null);

  // Filtered medicines
  const filteredMedicines = medicines.filter(m => {
    if (activeCategory !== 'all' && m.category !== activeCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = m.name.toLowerCase().includes(q);
      const matchBatch = m.batchId.toLowerCase().includes(q);
      const matchSubtext = m.subtext.toLowerCase().includes(q);
      if (!matchName && !matchBatch && !matchSubtext) return false;
    }
    if (statusFilter === 'critical' && m.status !== 'CRITICAL') return false;
    if (statusFilter === 'optimal' && m.status !== 'OPTIMAL') return false;
    if (statusFilter === 'expiring' && m.status !== 'EXPIRING_SOON') return false;
    if (supplierFilter !== 'all' && !m.supplier.toLowerCase().includes(supplierFilter.toLowerCase())) return false;
    return true;
  });

  const handleRecordMovement = (e) => {
    e.preventDefault();
    const target = medicines.find(m => m.id === selectedMedId);
    if (!target) return;

    const qty = parseFloat(movementQty) || 0;
    if (qty <= 0) return;

    if (movementType === 'dispense') {
      setMedicines(prev => prev.map(m => {
        if (m.id === selectedMedId) {
          const newStock = Math.max(0, m.stock - qty);
          const newPct = Math.round((newStock / (m.minStock * 1.5)) * 100);
          return {
            ...m,
            stock: newStock,
            percentage: newPct,
            status: newStock <= m.minStock ? 'CRITICAL' : 'OPTIMAL'
          };
        }
        return m;
      }));
      setToastMessage(`Dispensed ${qty} ${movementUnit} of ${target.name} to ${patientKarma}.`);
    } else {
      setMedicines(prev => prev.map(m => {
        if (m.id === selectedMedId) {
          const newStock = m.stock + qty;
          const newPct = Math.min(100, Math.round((newStock / (m.minStock * 1.5)) * 100));
          return {
            ...m,
            stock: newStock,
            percentage: newPct,
            status: newStock > m.minStock ? 'OPTIMAL' : 'WARNING'
          };
        }
        return m;
      }));
      setToastMessage(`Restocked +${qty} ${movementUnit} of ${target.name} (Batch ${target.batchId}).`);
    }

    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleQuickRestock = (med) => {
    setMedicines(prev => prev.map(m => {
      if (m.id === med.id) {
        const added = m.unit === 'kg' ? 5 : 2000;
        const newStock = m.stock + added;
        return {
          ...m,
          stock: newStock,
          percentage: 85,
          status: 'OPTIMAL'
        };
      }
      return m;
    }));
    setToastMessage(`Quick restocked ${med.name}! Batch marked optimal.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 md:px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-primary text-surface px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-on-tertiary-container animate-bounce">
          <span className="material-symbols-outlined text-secondary text-[22px]">check_circle</span>
          <span className="font-label-md text-label-md font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Sub-Header & Executive Title Bar */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-space-md">
        <div className="flex flex-col max-w-3xl">
          <div className="flex items-center gap-space-xs mb-space-xs">
            <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary bg-secondary-container px-space-sm py-0.5 rounded-full uppercase tracking-wider">
              <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              AYUSH GMP & NABH Compliant
            </span>
            <span className="font-body-sm text-body-sm text-outline">•</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant font-medium tracking-wide">Rasashala Vault A & Botanical Cold-Store</span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-primary font-semibold tracking-tight">
            Botanical & Rasashala Dispensary Ledger
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Classical Ayurvedic Formulations, Medicated Tailas, Ghritas, Churnas & Batch Audit Tracking for authentic Panchakarma therapeutics.
          </p>
        </div>
        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-space-sm">
          <button
            onClick={() => alert('AYUSH Schedule T Form 24-D Regulatory Ledger downloaded successfully.')}
            className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow text-primary font-label-lg text-label-lg transition-all active:scale-[0.98]"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px] text-tertiary">download</span>
            Export AYUSH Regulatory Ledger
          </button>
          <a
            href="#movement-studio"
            className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-primary-container hover:bg-secondary text-surface font-label-lg text-label-lg shadow-sm transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px] text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
            + Record Stock Movement
          </a>
        </div>
      </div>

      {/* Executive Stock Metrics Bar (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {/* Card 1: Total Formulations */}
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Active Inventory</span>
              <div className="flex items-baseline gap-space-xs mt-1">
                <span className="font-headline-lg text-headline-lg font-bold text-primary">148</span>
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">Formulations</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[22px]">medication</span>
            </div>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
            <span>Across 5 Classical Classes</span>
            <span className="font-label-sm text-label-sm text-secondary font-medium">100% Tracked</span>
          </div>
        </div>

        {/* Card 2: Low Stock Alerts */}
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-error"></div>
          <div className="flex items-start justify-between pl-1">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-error font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error animate-ping"></span>
                Critical Depletion
              </span>
              <div className="flex items-baseline gap-space-xs mt-1">
                <span className="font-headline-lg text-headline-lg font-bold text-error">
                  {medicines.filter(m => m.status === 'CRITICAL').length}
                </span>
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">Formulations</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-error-container/40 flex items-center justify-center text-error">
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            </div>
          </div>
          <div className="mt-space-md pt-space-xs pl-1 flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
            <span className="text-error font-medium">&lt; Minimum Batch Reserve</span>
            <button
              onClick={() => setStatusFilter(statusFilter === 'critical' ? 'all' : 'critical')}
              className="font-label-sm text-label-sm text-error underline hover:text-on-error-container"
              type="button"
            >
              {statusFilter === 'critical' ? 'Reset Filter' : 'View Items'}
            </button>
          </div>
        </div>

        {/* Card 3: Expiring within 90 Days */}
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-on-tertiary-container"></div>
          <div className="flex items-start justify-between pl-1">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-tertiary-container font-semibold">Stability Alert</span>
              <div className="flex items-baseline gap-space-xs mt-1">
                <span className="font-headline-lg text-headline-lg font-bold text-primary">7</span>
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">Batches</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined text-[22px]">hourglass_top</span>
            </div>
          </div>
          <div className="mt-space-md pt-space-xs pl-1 flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
            <span>Expiring within 90 Days</span>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-semibold">Priority Audit</span>
          </div>
        </div>

        {/* Card 4: Daily Clinical Consumption */}
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Today's Dispensed Burn</span>
              <div className="flex items-baseline gap-space-xs mt-1">
                <span className="font-headline-lg text-headline-lg font-bold text-primary">18.4</span>
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">Liters</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[22px]">water_drop</span>
            </div>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between font-body-sm text-body-sm">
            <span className="text-on-surface-variant">Medicated Tailas & Kashayas</span>
            <span className="font-label-sm text-label-sm text-secondary font-semibold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> +22% vs avg
            </span>
          </div>
        </div>
      </div>

      {/* Filter & Formulation Categorization Strip */}
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
        {/* Sanskrit Formulation Tabs */}
        <div className="flex items-center gap-space-xs overflow-x-auto pb-1 scrollbar-none" id="categoryTabs">
          {[
            { key: 'all', label: 'All Formulations', count: 148 },
            { key: 'tailas', label: 'Tailas (Medicated Oils)', count: 42 },
            { key: 'ghritas', label: 'Ghritas (Ghee Preparations)', count: 18 },
            { key: 'kashayas', label: 'Kashayas & Decoctions', count: 34 },
            { key: 'churnas', label: 'Churnas & Kwathas', count: 28 },
            { key: 'asava', label: 'Asava / Arishta & Vatis', count: 26 },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`px-space-md py-2 rounded-lg font-label-md text-label-md whitespace-nowrap font-medium flex items-center gap-1.5 transition-all ${
                activeCategory === tab.key
                  ? 'bg-primary-container text-surface shadow-sm'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full font-label-sm text-label-sm ${
                activeCategory === tab.key ? 'bg-surface-container-lowest/20 text-surface' : 'bg-surface-variant text-on-surface-variant'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Attribute Filter Line */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-space-sm pt-space-xs">
          <div className="relative w-full lg:max-w-xl">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formulation by Sanskrit or botanical name (e.g. Sahacharadi, Mahanarayana, Dashamoola)..."
              className="w-full h-10 pl-10 pr-space-md bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest transition-colors"
            />
          </div>
          <div className="flex items-center gap-space-sm w-full lg:w-auto justify-end overflow-x-auto">
            {/* Stock Status Dropdown */}
            <div className="flex items-center gap-1.5 bg-surface-container-low px-space-sm py-2 rounded-lg">
              <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer"
              >
                <option value="all">All Stock Levels</option>
                <option value="critical">Critical Low Stock</option>
                <option value="optimal">Sufficient & Optimal</option>
                <option value="expiring">Expiring &lt; 90 Days</option>
              </select>
            </div>
            {/* Supplier / Pharmacy Filter */}
            <div className="flex items-center gap-1.5 bg-surface-container-low px-space-sm py-2 rounded-lg">
              <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">Rasashala:</span>
              <select
                value={supplierFilter}
                onChange={(e) => setSupplierFilter(e.target.value)}
                className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer"
              >
                <option value="all">All Suppliers</option>
                <option value="kottakkal">Arya Vaidya Sala Kottakkal</option>
                <option value="vaidyaratnam">Vaidyaratnam Oushadhasala</option>
                <option value="in-house">In-House Clinical Rasashala</option>
              </select>
            </div>
            {/* Quick Refresh Action */}
            <button
              onClick={() => {
                setMedicines(INITIAL_MEDICINES);
                setSearchQuery('');
                setStatusFilter('all');
                setSupplierFilter('all');
                setActiveCategory('all');
              }}
              className="w-10 h-10 rounded-lg bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
              title="Refresh Inventory"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">sync</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Split / Grid (65% Table / 35% Dispense & Log Studio) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-start">
        {/* LEFT SECTION (~65% width = 8 cols on xl) */}
        <div className="xl:col-span-8 flex flex-col gap-space-md">
          {/* Botanical Stock Master Ledger Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
            <div className="p-space-md flex items-center justify-between bg-surface-container-low/60">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[22px]">inventory_2</span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-semibold">Master Dispensary Stock Roster</h2>
              </div>
              <div className="flex items-center gap-space-sm">
                <span className="font-body-sm text-body-sm text-outline">Sorted by: Urgent Restock Priority</span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">Audit Synchronized</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3 px-space-md font-semibold">Formulation & Class</th>
                    <th className="py-3 px-space-sm font-semibold">Batch ID</th>
                    <th className="py-3 px-space-sm font-semibold">On-Hand Balance</th>
                    <th className="py-3 px-space-sm font-semibold">Daily Burn</th>
                    <th className="py-3 px-space-sm font-semibold">Expiry Date</th>
                    <th className="py-3 px-space-sm font-semibold">Supplier / Source</th>
                    <th className="py-3 px-space-md text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container font-body-sm text-body-sm text-on-surface">
                  {filteredMedicines.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-space-md">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="font-label-lg text-label-lg font-semibold text-primary">{item.name}</span>
                            {item.status === 'CRITICAL' && (
                              <span className="px-1.5 py-0.5 rounded bg-error-container text-error font-label-sm text-label-sm font-bold">CRITICAL</span>
                            )}
                            {item.status === 'WARNING' && (
                              <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold">WARNING</span>
                            )}
                            {item.status === 'EXPIRING_SOON' && (
                              <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold">{item.statusLabel}</span>
                            )}
                            {item.status === 'OPTIMAL' && (
                              <span className="px-1.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">OPTIMAL</span>
                            )}
                          </div>
                          <span className="font-body-sm text-body-sm text-outline">{item.subtext}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-space-sm font-label-sm text-label-sm text-on-surface-variant font-mono">
                        {item.batchId}
                      </td>
                      <td className="py-3.5 px-space-sm">
                        <div className="flex flex-col w-36">
                          <div className="flex justify-between items-baseline mb-1">
                            <span className={`font-label-md text-label-md font-bold ${
                              item.status === 'CRITICAL' ? 'text-error' : item.status === 'WARNING' ? 'text-on-tertiary-container' : 'text-primary'
                            }`}>
                              {item.stock.toLocaleString()} {item.unit}
                            </span>
                            <span className="font-label-sm text-label-sm text-outline">Min: {item.minStock.toLocaleString()} {item.unit}</span>
                          </div>
                          <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.status === 'CRITICAL' ? 'bg-error' : item.status === 'WARNING' ? 'bg-on-tertiary-container' : 'bg-secondary'
                              }`}
                              style={{ width: `${Math.min(100, item.percentage)}%` }}
                            ></div>
                          </div>
                          <span className={`font-label-sm text-label-sm mt-0.5 ${
                            item.status === 'CRITICAL' ? 'text-error' : item.status === 'WARNING' ? 'text-on-tertiary-container' : 'text-secondary'
                          }`}>
                            {item.percentage}% Remaining
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-space-sm font-label-md text-label-md text-on-surface-variant">
                        {item.dailyBurn}
                      </td>
                      <td className="py-3.5 px-space-sm">
                        <span className={`font-label-md text-label-md font-medium ${item.status === 'EXPIRING_SOON' ? 'text-error font-bold' : 'text-on-surface'}`}>
                          {item.expiry}
                        </span>
                      </td>
                      <td className="py-3.5 px-space-sm">
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-primary font-medium">{item.supplier}</span>
                          <span className="font-label-sm text-label-sm text-secondary font-medium">{item.lotStatus}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-space-md text-right">
                        {item.status === 'CRITICAL' ? (
                          <button
                            onClick={() => handleQuickRestock(item)}
                            className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded-lg bg-error text-on-error font-label-sm text-label-sm font-semibold hover:bg-error/90 transition-colors shadow-sm"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[15px]">add_shopping_cart</span>
                            Quick Restock
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedMedId(item.id);
                              setMovementUnit(item.unit);
                              const el = document.getElementById('movement-studio');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1 px-space-sm py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold transition-colors"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[15px]">send_time_extension</span>
                            Log Dispense
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer Pagination & Ledger Summary */}
            <div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
              <div className="flex items-center gap-space-sm">
                <span>Showing {filteredMedicines.length} of 148 Formulations</span>
                <span className="text-outline">•</span>
                <span className="font-label-sm text-label-sm text-secondary font-medium">All batch seals intact under Schedule T guidelines</span>
              </div>
              <div className="flex items-center gap-space-xs">
                <button className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-outline hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <span className="px-3 py-1 rounded-lg bg-primary-container text-surface font-label-md text-label-md font-semibold">1</span>
                <button className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-outline hover:text-on-surface transition-colors">2</button>
                <button className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-outline hover:text-on-surface transition-colors">3</button>
                <button className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-outline hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Botanical Quality Control & In-House Herbarium Note */}
          <div className="bg-surface-container rounded-xl p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-xl bg-secondary text-surface flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px]">eco</span>
              </div>
              <div className="flex flex-col">
                <h4 className="font-headline-sm text-headline-sm text-primary font-semibold">Herbarium Fresh Decoction Schedule</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Dashamoola and Triphala daily decoctions are prepared at 05:00 AM every morning. Any unconsumed Kashaya must be discarded after 24 hours in accordance with Sharngadhara Samhita standards.
                </p>
              </div>
            </div>
            <button
              onClick={() => alert('Daily Herbarium Decoction Log is verified by Chief Dravya-Guna Vaidya.')}
              className="shrink-0 px-space-md py-2 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold shadow-sm hover:shadow transition-all"
              type="button"
            >
              Review Decoction Log
            </button>
          </div>
        </div>

        {/* RIGHT SECTION (~35% width = 4 cols on xl) */}
        <div className="xl:col-span-4 flex flex-col gap-space-md" id="movement-studio">
          {/* CARD 1: Dispense / Addition Transaction Card */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[22px]">swap_horiz</span>
                <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">Record Stock Movement</h3>
              </div>
              <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-container text-secondary font-semibold">Live Audit</span>
            </div>

            {/* Transaction Type Toggle */}
            <div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg gap-1">
              <button
                type="button"
                onClick={() => setMovementType('dispense')}
                className={`py-2 text-center rounded-md font-label-md text-label-md font-semibold transition-all ${
                  movementType === 'dispense'
                    ? 'bg-primary-container text-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Clinical Dispense
              </button>
              <button
                type="button"
                onClick={() => setMovementType('receipt')}
                className={`py-2 text-center rounded-md font-label-md text-label-md font-semibold transition-all ${
                  movementType === 'receipt'
                    ? 'bg-primary-container text-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                + New Stock Receipt
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleRecordMovement} className="flex flex-col gap-space-sm">
              {/* Formulation Select */}
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Select Formulation & Batch</label>
                <select
                  value={selectedMedId}
                  onChange={(e) => {
                    setSelectedMedId(e.target.value);
                    const selected = medicines.find(m => m.id === e.target.value);
                    if (selected) setMovementUnit(selected.unit);
                  }}
                  className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest cursor-pointer"
                >
                  {medicines.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} (Batch {m.batchId})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity & Measure */}
              <div className="grid grid-cols-2 gap-space-sm">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Quantity</label>
                  <input
                    type="number"
                    step="any"
                    value={movementQty}
                    onChange={(e) => setMovementQty(e.target.value)}
                    className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Unit</label>
                  <select
                    value={movementUnit}
                    onChange={(e) => setMovementUnit(e.target.value)}
                    className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none cursor-pointer"
                  >
                    <option value="ml">Milliliters (ml)</option>
                    <option value="gm">Grams (gm)</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="caps">Capsules / Vati</option>
                  </select>
                </div>
              </div>

              {/* Allocated Patient & Karma */}
              {movementType === 'dispense' ? (
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Allocated Patient & Karma Protocol</label>
                  <select
                    value={patientKarma}
                    onChange={(e) => setPatientKarma(e.target.value)}
                    className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest cursor-pointer"
                  >
                    <option value="Arun Menon (AYS-00104) — Kati Basti Treatment">Arun Menon (AYS-00104) — Kati Basti Treatment</option>
                    <option value="Sita Ramamurthy (AYS-00089) — Shirodhara 7-Day Cycle">Sita Ramamurthy (AYS-00089) — Shirodhara 7-Day Cycle</option>
                    <option value="Rajesh Sharma (AYS-00112) — Abhyanga & Swedana">Rajesh Sharma (AYS-00112) — Abhyanga & Swedana</option>
                    <option value="Ward General Consumption (Steam Boiler / Snehapana)">Ward General Consumption (Steam Boiler / Snehapana)</option>
                  </select>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Supplier & Certificate of Analysis</label>
                  <input
                    type="text"
                    defaultValue="Arya Vaidya Sala Kottakkal (CoA #AVS-2024-991)"
                    className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  />
                </div>
              )}

              {/* Practitioner Verification */}
              <div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between text-body-sm text-body-sm">
                <span className="text-on-surface-variant">Authorized Pharmacist:</span>
                <span className="font-label-md text-label-md text-primary font-semibold">Dr. Vaidya Ramdas</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full h-11 mt-1 rounded-xl bg-primary-container hover:bg-secondary text-surface font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                {movementType === 'dispense' ? 'Authorize & Log Clinical Dispense' : 'Verify & Add to Rasashala Ledger'}
              </button>
            </form>
          </div>

          {/* CARD 2: Recent Dispensary Activity */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-primary font-semibold">Recent Dispense Activity</span>
              <span className="font-label-sm text-label-sm text-secondary font-medium">Audit Trail</span>
            </div>
            <div className="flex flex-col divide-y divide-surface-container font-body-sm text-body-sm">
              <div className="py-2 flex items-center justify-between">
                <div>
                  <span className="font-medium text-primary block">Mahanarayana Taila (300 ml)</span>
                  <span className="text-outline text-xs">Arun Menon • Kati Basti</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">10:15 AM</span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <div>
                  <span className="font-medium text-primary block">Ksheerabala Taila (1,200 ml)</span>
                  <span className="text-outline text-xs">Sita Ramamurthy • Shirodhara Suite</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">09:40 AM</span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <div>
                  <span className="font-medium text-primary block">Dashamoola Kwatha (1.5 kg)</span>
                  <span className="text-outline text-xs">Swedana Steam Chamber 2</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">08:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
