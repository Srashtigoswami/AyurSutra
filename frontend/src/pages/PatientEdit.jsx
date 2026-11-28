import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import patientService from '../services/patientService';
import Card from '../components/Card';
import Button from '../components/Button';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import './PatientForm.css';

export default function PatientEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  const [patientIdDisplay, setPatientIdDisplay] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPatientData();
  }, [id]);

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      setErrorState(null);
      const res = await patientService.getById(id);
      if (res.data) {
        const p = res.data;
        setPatientIdDisplay(p.patientId);
        setFormData({
          firstName: p.firstName || '',
          lastName: p.lastName || '',
          dateOfBirth: p.dateOfBirth || '',
          gender: p.gender || 'MALE',
          phone: p.phone || '',
          email: p.email || '',
          bloodGroup: p.bloodGroup || '',
          address: p.address || '',
          emergencyContactName: p.emergencyContactName || '',
          emergencyContactPhone: p.emergencyContactPhone || '',
          medicalHistory: p.medicalHistory || '',
          allergies: p.allergies || '',
        });
      }
    } catch (err) {
      setGeneralError(err.response?.data?.message || 'Failed to fetch patient details.');
    } finally {
      setLoading(false);
    }
  };

  const setErrorState = (val) => setGeneralError(val);

  const validate = () => {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) errors.gender = 'Gender is required';

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10,15}$/.test(formData.phone.trim())) {
      errors.phone = 'Phone must be between 10 and 15 digits';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please provide a valid email address';
    }

    if (formData.emergencyContactPhone && !/^\d{10,15}$/.test(formData.emergencyContactPhone.trim())) {
      errors.emergencyContactPhone = 'Emergency phone must be 10-15 digits';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      setGeneralError(null);

      await patientService.update(id, formData);
      navigate(`/patients/${id}`, {
        state: { message: `Patient profile for ${formData.firstName} ${formData.lastName} updated successfully!` },
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
      } else {
        setGeneralError(err.response?.data?.message || 'Failed to update patient profile.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading patient record for editing..." />;
  }

  return (
    <div className="patient-form-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Patient Profile</h1>
          <p className="page-subtitle">Modifying profile for <strong>{patientIdDisplay}</strong></p>
        </div>
        <div className="header-actions">
          <Link to={`/patients/${id}`}>
            <Button variant="outline">&larr; Cancel & Return to Profile</Button>
          </Link>
        </div>
      </div>

      {generalError && (
        <Alert
          type="danger"
          message="Update Error"
          details={generalError}
          onClose={() => setGeneralError(null)}
        />
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-sections">
          <Card title="Personal Information" subtitle="Update core patient demographic details">
            <div className="form-grid-2">
              <FormField
                label="First Name"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                error={fieldErrors.firstName}
              />
              <FormField
                label="Last Name"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                error={fieldErrors.lastName}
              />
            </div>

            <div className="form-grid-3">
              <FormField
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={handleChange}
                error={fieldErrors.dateOfBirth}
              />
              <FormField
                label="Gender"
                name="gender"
                type="select"
                required
                value={formData.gender}
                onChange={handleChange}
                error={fieldErrors.gender}
                options={[
                  { value: 'MALE', label: 'Male' },
                  { value: 'FEMALE', label: 'Female' },
                  { value: 'OTHER', label: 'Other' },
                ]}
              />
              <FormField
                label="Blood Group"
                name="bloodGroup"
                type="select"
                value={formData.bloodGroup}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Blood Group' },
                  { value: 'A+', label: 'A+' },
                  { value: 'A-', label: 'A-' },
                  { value: 'B+', label: 'B+' },
                  { value: 'B-', label: 'B-' },
                  { value: 'AB+', label: 'AB+' },
                  { value: 'AB-', label: 'AB-' },
                  { value: 'O+', label: 'O+' },
                  { value: 'O-', label: 'O-' },
                ]}
              />
            </div>
          </Card>

          <Card title="Contact & Emergency Information" subtitle="Contact methods and relatives">
            <div className="form-grid-2">
              <FormField
                label="Phone Number"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                error={fieldErrors.phone}
              />
              <FormField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={fieldErrors.email}
              />
            </div>

            <FormField
              label="Residential Address"
              name="address"
              type="textarea"
              rows={2}
              value={formData.address}
              onChange={handleChange}
            />

            <div className="form-grid-2">
              <FormField
                label="Emergency Contact Name"
                name="emergencyContactName"
                value={formData.emergencyContactName}
                onChange={handleChange}
              />
              <FormField
                label="Emergency Contact Phone"
                name="emergencyContactPhone"
                value={formData.emergencyContactPhone}
                onChange={handleChange}
                error={fieldErrors.emergencyContactPhone}
              />
            </div>
          </Card>

          <Card title="Clinical Background & History" subtitle="Contraindications and medical conditions">
            <FormField
              label="Known Allergies"
              name="allergies"
              type="textarea"
              rows={2}
              value={formData.allergies}
              onChange={handleChange}
            />

            <FormField
              label="Medical History & Chief Complaints"
              name="medicalHistory"
              type="textarea"
              rows={4}
              value={formData.medicalHistory}
              onChange={handleChange}
            />
          </Card>

          <div className="form-submit-bar">
            <Link to={`/patients/${id}`}>
              <Button variant="outline" size="lg">Discard Changes</Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
