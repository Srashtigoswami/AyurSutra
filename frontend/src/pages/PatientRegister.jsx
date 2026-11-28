import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import patientService from '../services/patientService';
import Card from '../components/Card';
import Button from '../components/Button';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import './PatientForm.css';

export default function PatientRegister() {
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

  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

      const res = await patientService.create(formData);
      if (res.data && res.data.id) {
        navigate(`/patients/${res.data.id}`, {
          state: { message: `Patient ${res.data.firstName} ${res.data.lastName} registered successfully!` },
        });
      } else {
        navigate('/patients');
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
      } else {
        setGeneralError(err.response?.data?.message || 'Failed to register patient. Please check the backend connection.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="patient-form-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Register New Patient</h1>
          <p className="page-subtitle">Enter clinical and demographic details for admission</p>
        </div>
        <div className="header-actions">
          <Link to="/patients">
            <Button variant="outline">&larr; Back to Patient List</Button>
          </Link>
        </div>
      </div>

      {generalError && (
        <Alert
          type="danger"
          message="Registration Error"
          details={generalError}
          onClose={() => setGeneralError(null)}
        />
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-sections">
          {/* Personal Information */}
          <Card title="Personal Information" subtitle="Basic patient demographic data">
            <div className="form-grid-2">
              <FormField
                label="First Name"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                error={fieldErrors.firstName}
                placeholder="e.g. Ramesh"
              />
              <FormField
                label="Last Name"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                error={fieldErrors.lastName}
                placeholder="e.g. Sharma"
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

          {/* Contact Details */}
          <Card title="Contact & Emergency Information" subtitle="Address, contact phone, and relative details">
            <div className="form-grid-2">
              <FormField
                label="Primary Phone Number"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                error={fieldErrors.phone}
                placeholder="10-digit mobile number"
              />
              <FormField
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={fieldErrors.email}
                placeholder="patient@example.com"
              />
            </div>

            <FormField
              label="Residential Address"
              name="address"
              type="textarea"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              placeholder="Full residential address, street, city, pin code"
            />

            <div className="form-grid-2">
              <FormField
                label="Emergency Contact Name"
                name="emergencyContactName"
                value={formData.emergencyContactName}
                onChange={handleChange}
                placeholder="Name of family member / guardian"
              />
              <FormField
                label="Emergency Contact Phone"
                name="emergencyContactPhone"
                value={formData.emergencyContactPhone}
                onChange={handleChange}
                error={fieldErrors.emergencyContactPhone}
                placeholder="Emergency contact phone number"
              />
            </div>
          </Card>

          {/* Medical History */}
          <Card title="Clinical Background & Medical History" subtitle="Relevant pre-existing conditions, allergies, or past treatments">
            <FormField
              label="Known Allergies"
              name="allergies"
              type="textarea"
              rows={2}
              value={formData.allergies}
              onChange={handleChange}
              placeholder="e.g. Allergic to sesame oil, sulfa drugs, specific herbal preparations..."
              helperText="Important for safe Panchakarma oil and herbal medicine selection"
            />

            <FormField
              label="Medical History & Chief Complaints"
              name="medicalHistory"
              type="textarea"
              rows={4}
              value={formData.medicalHistory}
              onChange={handleChange}
              placeholder="Prior chronic conditions (e.g. hypertension, diabetes, arthritis), previous surgeries, current medications..."
            />
          </Card>

          <div className="form-submit-bar">
            <Link to="/patients">
              <Button variant="outline" size="lg">Cancel</Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
            >
              Complete Registration
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
