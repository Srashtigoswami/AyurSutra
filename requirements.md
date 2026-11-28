# AyurSutra — Requirements Specification

## Project Summary
AyurSutra is a Panchakarma Patient Management and Therapy Scheduling system for Ayurvedic hospitals and clinics. It manages patients, clinical assessments, physician-approved treatment plans, therapy sessions, therapist allocation, medicine inventory, and follow-ups.

**The software does not autonomously diagnose or prescribe. All clinical decisions require physician authorization.**

---

## Functional Requirements

### FR-1: Authentication & Authorization
- FR-1.1: Users log in with username and password.
- FR-1.2: Passwords are hashed with BCrypt before storage.
- FR-1.3: JWT-based stateless authentication.
- FR-1.4: Role-based access control enforced on backend endpoints.
- FR-1.5: Four roles — ADMIN, RECEPTIONIST, PHYSICIAN, THERAPIST.
- FR-1.6: Frontend routes are protected but not relied upon for security.

### FR-2: Patient Management
- FR-2.1: Register patients with name, age, gender, contact, address, medical history.
- FR-2.2: Auto-generate unique patient ID (e.g., AYS-00001).
- FR-2.3: Search patients by name or patient ID.
- FR-2.4: View paginated patient list.
- FR-2.5: View full patient profile with history.
- FR-2.6: Edit patient information.
- FR-2.7: Validate required fields; prevent duplicate identifiers.

### FR-3: Clinical Assessments
- FR-3.1: Record Prakriti (constitution) and Vikriti (imbalance) assessments.
- FR-3.2: Capture medical history, allergies, observations, assessment date.
- FR-3.3: Associate assessments with patients and the assessing physician.
- FR-3.4: Maintain timestamps; restrict creation to PHYSICIAN role.

### FR-4: Treatment Plans
- FR-4.1: Create draft treatment plans linked to a patient and assessment.
- FR-4.2: Add therapies with type, sequence, planned dates, duration, frequency, instructions.
- FR-4.3: Supported therapies: Abhyanga, Swedana, Virechana, Basti, Nasya, Shirodhara.
- FR-4.4: Status lifecycle: DRAFT → PENDING_APPROVAL → APPROVED → ACTIVE → COMPLETED / CANCELLED.
- FR-4.5: Only PHYSICIAN can approve or modify clinical decisions.
- FR-4.6: Historical records preserved when plans change.

### FR-5: Therapy Scheduling
- FR-5.1: Schedule individual sessions from approved plans.
- FR-5.2: Assign therapist and room per session.
- FR-5.3: Detect and prevent therapist/room time conflicts on the backend.
- FR-5.4: Session statuses: SCHEDULED, COMPLETED, MISSED, CANCELLED.
- FR-5.5: Support rescheduling and cancellation.
- FR-5.6: Only approved plans can generate sessions.

### FR-6: Therapist Management
- FR-6.1: Maintain therapist profiles with specializations.
- FR-6.2: Track availability and assigned sessions.
- FR-6.3: Therapists view their own upcoming appointments.
- FR-6.4: Restrict patient detail access to what is necessary.

### FR-7: Medicine Inventory
- FR-7.1: Track medicine name, stock quantity, unit, batch number, expiry, supplier.
- FR-7.2: Record stock additions and deductions with timestamps.
- FR-7.3: Generate low-stock alerts (threshold configurable per medicine).
- FR-7.4: Generate expiry warnings (within 90 days).
- FR-7.5: Maintain auditable inventory transaction log.

### FR-8: Progress & Follow-ups
- FR-8.1: Record session completion notes and observations.
- FR-8.2: Track patient progress against the approved plan.
- FR-8.3: Schedule follow-up appointments with date, notes, type.
- FR-8.4: Record follow-up outcomes and next steps.
- FR-8.5: Dashboard shows upcoming and overdue follow-ups.

### FR-9: Dashboard
- FR-9.1: Summary cards — total patients, upcoming sessions, completed sessions, available therapists, low-stock medicines, pending follow-ups.
- FR-9.2: Recent activity feed and upcoming appointments list.
- FR-9.3: Role-filtered data (e.g., therapist sees only own sessions).
- FR-9.4: All data from backend APIs, no hardcoded values.

---

## Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | Responsive UI — desktop, tablet, mobile |
| NFR-2 | API response < 500ms for standard CRUD |
| NFR-3 | Paginated lists (default 20 items/page) |
| NFR-4 | Input validation on both client and server |
| NFR-5 | Consistent JSON error responses with HTTP status codes |
| NFR-6 | No credentials in source code |
| NFR-7 | CORS configured for local frontend origin |
| NFR-8 | Transactional integrity for multi-step operations |
| NFR-9 | Accessible UI with proper labels and contrast |
| NFR-10 | Secure password storage (BCrypt) |

---

## User Roles

| Role | Permissions |
|------|-------------|
| ADMIN | Full system access, user management |
| RECEPTIONIST | Patient registration, scheduling, follow-ups |
| PHYSICIAN | Assessments, treatment plans, approvals, progress notes |
| THERAPIST | View assigned sessions, record session completion |

---

## Constraints
- MySQL as the only database.
- Java 17+ / Spring Boot 3.x for backend.
- React 18+ / Vite for frontend.
- No additional frameworks beyond those specified.

## Assumptions
- Single-center deployment (no multi-tenancy in MVP).
- English-only interface for MVP.
- Time zone is server-local for MVP.
- Admin seeds initial users; no self-registration.

## MVP Scope
Phase 1: Project setup, patient CRUD with working frontend-backend integration.
Phase 2: Authentication, roles, protected routes.
Phase 3: Assessments, treatment plans, therapy scheduling.
Phase 4: Medicines, inventory, progress tracking, follow-ups, full dashboard.
Phase 5: Testing, validation hardening, UI polish.
