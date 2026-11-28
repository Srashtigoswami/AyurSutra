import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import patientService from '../services/patientService';
import ConfirmDialog from '../components/ConfirmDialog';
import { formatDate, calculateAge, getGenderLabel } from '../utils/helpers';

export default function PatientList() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [activeQuery, setActiveQuery] = useState(initialSearch);
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [bloodFilter, setBloodFilter] = useState('ALL');

  // Pagination
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const pageSize = 10;

  // Delete modal state
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Register Modal state (Slide-over drawer from Stitch design)
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'MALE',
    phone: '',
    email: '',
    bloodGroup: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    medicalHistory: '',
    allergies: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPatients(currentPage, activeQuery);
  }, [currentPage, activeQuery]);

  const fetchPatients = async (page, query) => {
    try {
      setLoading(true);
      setError(null);
      let res;
      if (query.trim()) {
        res = await patientService.search(query.trim(), page, pageSize);
      } else {
        res = await patientService.getAll(page, pageSize);
      }

      if (res.data) {
        setPatients(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
        setTotalElements(res.data.totalElements || 0);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(0);
    setActiveQuery(searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActiveQuery('');
    setCurrentPage(0);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name required';
    if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth required';
    if (!formData.phone.trim()) errors.phone = 'Phone number required';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
      setIsSubmitting(true);
      await patientService.create(formData);
      setShowRegisterModal(false);
      setSuccessMsg('Patient admitted and dossier initialized successfully.');
      setFormData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 'MALE',
        phone: '',
        email: '',
        bloodGroup: '',
        address: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        medicalHistory: '',
        allergies: '',
      });
      fetchPatients(0, '');
    } catch (err) {
      if (err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
      } else {
        setError(err.response?.data?.message || 'Failed to admit patient.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const promptDelete = (patient) => {
    setDeleteId(patient.id);
    setDeleteName(`${patient.firstName} ${patient.lastName} (${patient.patientId})`);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      setIsDeleting(true);
      await patientService.delete(deleteId);
      setSuccessMsg('Patient record archived successfully.');
      setDeleteId(null);
      fetchPatients(currentPage, activeQuery);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove patient dossier.');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredPatients = patients.filter((p) => {
    if (genderFilter !== 'ALL' && p.gender !== genderFilter) return false;
    if (bloodFilter !== 'ALL' && p.bloodGroup !== bloodFilter) return false;
    return true;
  });

  return (
    <div className="w-full flex flex-col bg-background min-h-screen">
      {/* Top Context & Metric Ribbon (Matching Stitch Screen 4) */}
      <div className="w-full bg-surface-container-low px-margin py-space-md border-b border-outline-variant/30">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-tertiary-container shadow-sm">
              <span className="material-symbols-outlined text-[24px]">folder_shared</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs">
                <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold text-lg">
                  Patient Directory & Clinical Registry
                </span>
                <span className="px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                  Active Sanctuary
                </span>
              </div>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Manage registered patients, demographic dossiers, and clinical admission records.
              </span>
            </div>
          </div>

          {/* Quick Registry Statistics */}
          <div className="flex items-center gap-space-md overflow-x-auto py-1">
            <div className="flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-xs rounded-xl shadow-sm border border-outline-variant/30">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">In-Care Inpatients</span>
                <span className="font-headline-sm text-headline-sm text-primary leading-tight font-semibold">21</span>
              </div>
            </div>
            <div className="flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-xs rounded-xl shadow-sm border border-outline-variant/30">
              <span className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container"></span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Panchakarma Cycles</span>
                <span className="font-headline-sm text-headline-sm text-primary leading-tight font-semibold">44</span>
              </div>
            </div>
            <div className="flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-xs rounded-xl shadow-sm border border-outline-variant/30">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Total Dossiers</span>
                <span className="font-headline-sm text-headline-sm text-primary leading-tight font-semibold">{totalElements}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Canvas Section */}
      <div className="max-w-[1600px] mx-auto w-full px-margin py-space-lg flex flex-col gap-space-lg">
        {successMsg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-between text-sm">
            <span>✓ {successMsg}</span>
            <button onClick={() => setSuccessMsg('')} className="font-bold">✕</button>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 flex items-center justify-between text-sm">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)} className="font-bold">✕</button>
          </div>
        )}

        {/* Controls Bar: Search & Multi-Filters */}
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col xl:flex-row gap-space-md items-stretch xl:items-center justify-between">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-[280px]">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
            <input
              type="text"
              placeholder="Search by Patient Name, Phone, or AYS-ID (e.g. AYS-00001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-low pl-10 pr-space-md py-space-xs text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-colors h-10 shadow-inner"
            />
          </form>

          {/* Filter Controls Group */}
          <div className="flex flex-wrap items-center gap-space-sm">
            {/* Gender Filter */}
            <div className="relative">
              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="appearance-none bg-surface-container-low text-on-surface font-label-md text-label-md pl-3 pr-8 py-2 rounded-lg cursor-pointer h-10 focus:outline-none"
              >
                <option value="ALL">Gender: All</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
              <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">keyboard_arrow_down</span>
            </div>

            {/* Blood Group Filter */}
            <div className="relative">
              <select
                value={bloodFilter}
                onChange={(e) => setBloodFilter(e.target.value)}
                className="appearance-none bg-surface-container-low text-on-surface font-label-md text-label-md pl-3 pr-8 py-2 rounded-lg cursor-pointer h-10 focus:outline-none"
              >
                <option value="ALL">Blood: All</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
                <option value="AB+">AB+</option>
              </select>
              <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">keyboard_arrow_down</span>
            </div>

            {activeQuery && (
              <button
                onClick={handleClearSearch}
                className="w-10 h-10 flex items-center justify-center bg-surface-container-low text-on-surface-variant rounded-lg hover:bg-surface-container transition-colors"
                title="Reset Search"
              >
                <span className="material-symbols-outlined text-[18px]">filter_alt_off</span>
              </button>
            )}

            {/* CTA Register Patient Button */}
            <button
              onClick={() => setShowRegisterModal(true)}
              className="bg-primary-container text-surface px-space-md py-2 rounded-xl font-label-lg text-label-lg flex items-center gap-space-xs shadow-md hover:bg-secondary transition-all ml-auto xl:ml-2 h-10"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px] text-on-tertiary-container">person_add</span>
              <span>Register New Patient</span>
            </button>
          </div>
        </div>

        {/* Patient Data Table Section */}
        <div className="w-full bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col">
          <div className="p-space-md bg-surface-container-low/60 flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary text-[22px]">patient_list</span>
              <span className="font-headline-sm text-headline-sm text-primary font-semibold text-lg">Active Clinical Dossiers</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm font-medium">
                {filteredPatients.length} Shown
              </span>
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-on-surface-variant">Loading patient directory...</div>
          ) : filteredPatients.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[44px] text-outline mb-2">group_off</span>
              <p className="font-medium">No patient records found.</p>
              <button
                onClick={() => setShowRegisterModal(true)}
                className="mt-3 px-4 py-2 bg-primary-container text-surface rounded-lg text-sm"
              >
                Admit First Patient
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider border-b border-outline-variant/30">
                    <th className="py-3 px-space-md">Patient Dossier</th>
                    <th className="py-3 px-space-md">Age & Demographics</th>
                    <th className="py-3 px-space-md">Contact Phone</th>
                    <th className="py-3 px-space-md">Blood & Allergies</th>
                    <th className="py-3 px-space-md">Admission Date</th>
                    <th className="py-3 px-space-md text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 font-body-sm text-body-sm">
                  {filteredPatients.map((p) => (
                    <tr key={p.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-space-md">
                        <Link to={`/patients/${p.id}`} className="font-semibold text-primary hover:underline block text-base">
                          {p.firstName} {p.lastName}
                        </Link>
                        <span className="font-mono text-xs text-secondary font-bold bg-secondary-container/50 px-1.5 py-0.5 rounded">
                          {p.patientId}
                        </span>
                      </td>
                      <td className="py-3.5 px-space-md">
                        <span className="block font-medium">{calculateAge(p.dateOfBirth)} years</span>
                        <span className="text-xs text-on-surface-variant">{getGenderLabel(p.gender)}</span>
                      </td>
                      <td className="py-3.5 px-space-md">
                        <span className="font-medium text-primary block">{p.phone}</span>
                        {p.email && <span className="text-xs text-on-surface-variant">{p.email}</span>}
                      </td>
                      <td className="py-3.5 px-space-md">
                        <div className="flex items-center gap-1.5">
                          {p.bloodGroup && (
                            <span className="px-2 py-0.5 rounded bg-primary-fixed text-primary font-bold text-xs">
                              {p.bloodGroup}
                            </span>
                          )}
                          {p.allergies ? (
                            <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-semibold text-xs flex items-center gap-1" title={p.allergies}>
                              <span className="material-symbols-outlined text-[14px]">warning</span> Allergy
                            </span>
                          ) : (
                            <span className="text-xs text-on-surface-variant">No known allergy</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-space-md text-on-surface-variant text-xs">
                        {formatDate(p.createdAt)}
                      </td>
                      <td className="py-3.5 px-space-md text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/patients/${p.id}`}
                            className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-primary font-label-sm text-label-sm"
                          >
                            View
                          </Link>
                          <Link
                            to={`/patients/${p.id}/edit`}
                            className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => promptDelete(p)}
                            className="p-1 rounded text-red-600 hover:bg-red-50"
                            title="Archive"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="p-space-md bg-surface-container-low flex items-center justify-between border-t border-outline-variant/20">
              <span className="text-xs text-on-surface-variant">
                Page {currentPage + 1} of {totalPages} ({totalElements} total patients)
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="px-3 py-1 rounded bg-surface-container-lowest border border-outline-variant/50 text-xs font-medium disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  disabled={currentPage >= totalPages - 1}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="px-3 py-1 rounded bg-surface-container-lowest border border-outline-variant/50 text-xs font-medium disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Register New Patient Slide-over Modal (Matching Stitch Screen 4) */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-primary-container/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest w-full max-w-2xl rounded-2xl shadow-2xl border border-outline-variant/30 max-h-[90vh] flex flex-col overflow-hidden animate-fade-in">
            <div className="px-6 py-4 bg-primary-container text-surface flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-on-tertiary-container">person_add</span>
                <h3 className="font-headline-sm text-lg font-bold">New Patient Admission & Dossier</h3>
              </div>
              <button onClick={() => setShowRegisterModal(false)} className="text-surface hover:text-on-tertiary-container">✕</button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  />
                  {fieldErrors.firstName && <span className="text-xs text-red-600">{fieldErrors.firstName}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  />
                  {fieldErrors.lastName && <span className="text-xs text-red-600">{fieldErrors.lastName}</span>}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Primary Phone *</label>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="10-digit number"
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  />
                  {fieldErrors.phone && <span className="text-xs text-red-600">{fieldErrors.phone}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Known Allergies (Contraindications)</label>
                <textarea
                  name="allergies"
                  rows={2}
                  value={formData.allergies}
                  onChange={handleFormChange}
                  placeholder="e.g. Allergic to sesame oil (Tila Taila), mustard seed, specific herbs..."
                  className="w-full p-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Medical History & Chief Complaints</label>
                <textarea
                  name="medicalHistory"
                  rows={3}
                  value={formData.medicalHistory}
                  onChange={handleFormChange}
                  placeholder="Prior conditions, previous panchakarma treatments, current medications..."
                  className="w-full p-3 bg-surface-container-low rounded-lg text-sm border border-outline-variant/30"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2 rounded-lg bg-surface-container text-on-surface font-medium text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-lg bg-primary text-on-primary hover:bg-secondary font-medium text-sm shadow-sm transition-colors"
                >
                  {isSubmitting ? 'Admitting...' : 'Complete Patient Admission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Archive Patient Dossier"
        message={`Are you sure you want to remove the clinical dossier for ${deleteName}?`}
        confirmText="Confirm Archive"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
