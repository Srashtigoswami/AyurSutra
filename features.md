# AyurSutra — Feature List by Module

## Module A: Authentication & User Management
- [x] Login form with username/password
- [ ] JWT token generation and validation
- [ ] Logout (client-side token removal)
- [ ] Role-based route protection (frontend)
- [ ] Role-based endpoint authorization (backend)
- [ ] Admin: create/edit/deactivate users
- [ ] Password change

## Module B: Patient Management
- [x] Patient registration form with validation
- [x] Patient list with pagination
- [x] Patient search by name or ID
- [x] Patient profile view
- [x] Edit patient information
- [x] Backend CRUD API with validation
- [ ] Duplicate patient ID prevention

## Module C: Clinical Assessments
- [ ] Create assessment (Prakriti, Vikriti, history, allergies, observations)
- [ ] Link assessment to patient and physician
- [ ] View assessment history per patient
- [ ] Edit assessment (physician only)

## Module D: Treatment Plans
- [ ] Create draft plan linked to patient/assessment
- [ ] Add therapy items (type, sequence, dates, duration, frequency, instructions)
- [ ] Submit plan for approval
- [ ] Physician approval workflow
- [ ] Plan status tracking (DRAFT → APPROVED → ACTIVE → COMPLETED)
- [ ] Cancel plan with reason
- [ ] View plan history

## Module E: Therapy Scheduling
- [ ] Schedule session from approved plan
- [ ] Assign therapist and room
- [ ] Conflict detection (therapist + room + time)
- [ ] Reschedule session
- [ ] Cancel session
- [ ] View daily/weekly schedule
- [ ] Filter by therapist, room, or patient

## Module F: Therapist Management
- [ ] Therapist profile CRUD
- [ ] Specialization tracking
- [ ] Availability management
- [ ] View own assigned sessions (therapist role)

## Module G: Medicine Inventory
- [ ] Medicine CRUD (name, stock, unit, batch, expiry, supplier)
- [ ] Stock addition with transaction record
- [ ] Stock deduction with transaction record
- [ ] Low-stock alerts (configurable threshold)
- [ ] Expiry warnings (within 90 days)
- [ ] Transaction audit log

## Module H: Progress & Follow-ups
- [ ] Record session completion notes
- [ ] Track progress against plan
- [ ] Schedule follow-up appointment
- [ ] Record follow-up outcome
- [ ] Upcoming/overdue follow-up views

## Module I: Dashboard
- [ ] Summary cards (patients, sessions, therapists, medicines, follow-ups)
- [ ] Recent activity feed
- [ ] Upcoming appointments
- [ ] Role-filtered views
- [ ] All data from backend APIs
