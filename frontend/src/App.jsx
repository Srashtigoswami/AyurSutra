import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import PatientList from './pages/PatientList';
import PatientRegister from './pages/PatientRegister';
import PatientProfile from './pages/PatientProfile';
import PatientEdit from './pages/PatientEdit';
import Assessments from './pages/Assessments';
import TreatmentPlans from './pages/TreatmentPlans';
import TherapySchedule from './pages/TherapySchedule';
import Therapists from './pages/Therapists';
import Medicines from './pages/Medicines';
import FollowUps from './pages/FollowUps';
import NotFound from './pages/NotFound';

import Login from './pages/Login';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Role-Based Clinical Login */}
        <Route path="/login" element={<Login />} />

        {/* Clinical Application Portal with Upper Navbar Layout */}
        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* Patient Management Routes */}
          <Route path="patients" element={<PatientList />} />
          <Route path="patients/new" element={<PatientRegister />} />
          <Route path="patients/:id" element={<PatientProfile />} />
          <Route path="patients/:id/edit" element={<PatientEdit />} />

          {/* Clinical & Operations Routes */}
          <Route path="assessments" element={<Assessments />} />
          <Route path="treatment-plans" element={<TreatmentPlans />} />
          <Route path="schedule" element={<TherapySchedule />} />
          <Route path="therapists" element={<Therapists />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="follow-ups" element={<FollowUps />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
