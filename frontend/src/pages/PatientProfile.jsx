import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import patientService from '../services/patientService';
import ConfirmDialog from '../components/ConfirmDialog';
import { formatDate, calculateAge, getGenderLabel } from '../utils/helpers';

export default function PatientProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await patientService.getById(id);
      if (res.data) {
        setPatient(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Patient record could not be found.');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    try {
      setIsDeleting(true);
      await patientService.delete(id);
      navigate('/patients');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove patient dossier.');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-[1600px] mx-auto px-margin py-space-xl text-center text-on-surface-variant">
        Loading patient clinical dossier...
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="w-full max-w-[1600px] mx-auto px-margin py-space-xl">
        <div className="p-4 rounded-xl bg-error-container text-on-error-container mb-4">
          {error || 'Patient record not found.'}
        </div>
        <Link to="/patients" className="px-4 py-2 bg-primary-container text-surface rounded-lg text-sm">
          &larr; Back to Patient Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1600px] mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
      {/* Patient Header Dossier Card (Matching Stitch Screen 5) */}
      <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg relative overflow-hidden border border-outline-variant/30">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary-container/20 pointer-events-none blur-3xl"></div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-lg z-10">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-primary-container text-surface flex items-center justify-center font-bold text-2xl shadow-sm border-2 border-on-tertiary-container/40">
              {patient.firstName.charAt(0)}{patient.lastName.charAt(0)}
            </div>
            <span
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm border-2 border-surface-container-lowest"
              title="Active Patient"
            >
              <span className="material-symbols-outlined text-[14px]">check</span>
            </span>
          </div>

          <div className="flex flex-col gap-space-xs">
            <div className="flex flex-wrap items-center gap-space-sm">
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold text-2xl">
                {patient.firstName} {patient.lastName}
              </h1>
              <span className="font-label-sm text-label-sm bg-primary-container text-surface px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono font-bold">
                {patient.patientId}
              </span>
              {patient.bloodGroup && (
                <span className="font-label-sm text-label-sm bg-surface-container text-on-surface-variant px-2.5 py-0.5 rounded-full font-medium">
                  {patient.bloodGroup} Positive
                </span>
              )}
              <span className="font-label-sm text-label-sm bg-on-tertiary-container/15 text-on-tertiary-container px-2.5 py-0.5 rounded-full font-semibold">
                Prakriti: Vata-Pitta
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs text-on-surface-variant font-body-sm text-body-sm mt-1">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-outline">cake</span>
                Age: {calculateAge(patient.dateOfBirth)} • {getGenderLabel(patient.gender)}
              </span>
              <span className="text-outline/40">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-outline">login</span>
                Admitted: {formatDate(patient.createdAt)}
              </span>
              <span className="text-outline/40">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-outline">meeting_room</span>
                Ward: Dhanvantari Wing • Suite 04
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-space-sm z-10 w-full lg:w-auto">
          <Link
            to={`/patients/${patient.id}/edit`}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-space-xs bg-surface-container-low hover:bg-surface-container text-primary px-space-md py-space-sm rounded-lg font-label-md text-label-md transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">edit_note</span>
            <span>Edit Dossier</span>
          </Link>
          <Link
            to="/schedule"
            className="w-full sm:w-auto flex items-center justify-center gap-space-xs bg-primary-container hover:bg-secondary text-on-primary px-space-md py-space-sm rounded-lg font-label-md text-label-md transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px] text-on-tertiary-container">add_circle</span>
            <span>Schedule Therapy</span>
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="p-2 rounded-lg bg-surface-container-low hover:bg-red-50 text-red-600 transition-colors"
            title="Archive Patient"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="w-full overflow-x-auto pb-1">
        <nav className="flex items-center gap-space-xs min-w-max bg-surface-container-low p-1.5 rounded-xl border border-outline-variant/30">
          {[
            { id: 'overview', label: 'Clinical Overview', icon: 'clinical_notes' },
            { id: 'assessments', label: 'Prakriti & Assessments', icon: 'psychiatry' },
            { id: 'plans', label: 'Treatment Plans (Active)', icon: 'spa' },
            { id: 'history', label: 'Therapy History & Vitals', icon: 'vital_signs' },
            { id: 'medicines', label: 'Botanical Prescriptions', icon: 'medication' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-space-md py-space-sm rounded-lg font-label-lg text-label-lg flex items-center gap-space-xs transition-all ${
                activeTab === tab.id
                  ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/60'
              }`}
            >
              <span className={`material-symbols-outlined text-[18px] ${activeTab === tab.id ? 'text-on-tertiary-container' : ''}`}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab 1: Clinical Overview Grid */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            {/* Critical Allergies & Contraindications */}
            <div className="w-full bg-error-container/40 rounded-xl p-space-lg shadow-sm flex flex-col gap-space-xs relative overflow-hidden border border-red-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-error"></div>
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-error text-[24px]">warning</span>
                <h2 className="font-headline-sm text-headline-sm text-on-error-container font-semibold text-lg">
                  Critical Allergies & Contraindications
                </h2>
              </div>
              <div className="mt-space-xs bg-surface-container-lowest/80 rounded-lg p-space-md flex flex-col gap-1">
                {patient.allergies ? (
                  <>
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Recorded contraindication: <span className="text-error font-semibold">{patient.allergies}</span>
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Strict clinical caution: Avoid specified substances during Snehasveda and Snehana procedures.
                    </p>
                  </>
                ) : (
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    No active drug or oil allergies recorded in this patient dossier.
                  </p>
                )}
              </div>
            </div>

            {/* Contact & Registry Details */}
            <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md border border-outline-variant/30">
              <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/20">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary text-[20px]">contact_phone</span>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-semibold text-base">Contact & Registry Details</h2>
                </div>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">Verified</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md text-body-sm">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-sm text-label-sm text-outline">Primary Mobile</span>
                  <span className="font-body-md text-body-md text-on-surface font-medium">{patient.phone}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-sm text-label-sm text-outline">Email Address</span>
                  <span className="font-body-md text-body-md text-on-surface truncate">{patient.email || 'Not provided'}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:col-span-2">
                  <span className="font-label-sm text-label-sm text-outline">Residential Address</span>
                  <span className="font-body-md text-body-md text-on-surface">{patient.address || 'Standard Residence Recorded'}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:col-span-2 bg-surface-container-low p-space-sm rounded-lg">
                  <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">Emergency Attendant / Kin</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-body-md text-body-md text-on-surface font-medium">
                      {patient.emergencyContactName || 'Family Contact on File'}
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-medium">
                      {patient.emergencyContactPhone || '—'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Nidana & Clinical History */}
            <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md border border-outline-variant/30">
              <div className="flex items-center gap-space-xs pb-space-xs border-b border-outline-variant/20">
                <span className="material-symbols-outlined text-secondary text-[20px]">history_edu</span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-semibold text-base">Nidana & Clinical History</h2>
              </div>
              <div className="text-body-md text-on-surface-variant leading-relaxed">
                <p>{patient.medicalHistory || 'Baseline physical condition recorded upon admission.'}</p>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Active Panchakarma Regimen & Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
              <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/20">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary text-[20px]">spa</span>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-semibold text-lg">
                    Current Panchakarma Regimen (Cycle Day 4 of 14)
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                  Approved by Dr. Vaidya
                </span>
              </div>

              <div className="space-y-space-sm mt-1">
                {[
                  {
                    name: 'Sarvanga Abhyanga',
                    desc: 'Synchronized warm oil massage with Dhanwantharam Taila',
                    time: '08:00 AM Daily',
                    status: 'Active (Completed Day 4)',
                    therapists: 'Manoj & Suresh',
                  },
                  {
                    name: 'Bashpa Swedana',
                    desc: 'Dashamoola herbal steam chamber sudation (15 mins)',
                    time: '09:00 AM Daily',
                    status: 'Active (Completed Day 4)',
                    therapists: 'Manoj & Suresh',
                  },
                  {
                    name: 'Kala Basti Sequence',
                    desc: 'Alternating Anuvasana & Niruha herbal enemas (16 Cycles)',
                    time: 'Starting Day 6',
                    status: 'Scheduled',
                    therapists: 'Dr. Vaidya K. & Ramesh',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-surface-container-low flex items-start justify-between gap-3">
                    <div>
                      <strong className="text-primary block text-sm">{item.name}</strong>
                      <span className="text-xs text-on-surface-variant">{item.desc}</span>
                      <div className="flex items-center gap-2 mt-1 text-xs text-secondary font-medium">
                        <span>⏱️ {item.time}</span>
                        <span>•</span>
                        <span>🧘 {item.therapists}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-semibold text-xs whitespace-nowrap">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteModal}
        title="Archive Patient Dossier"
        message={`Are you sure you want to remove the clinical dossier for ${patient.firstName} ${patient.lastName}?`}
        confirmText="Confirm Archive"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
