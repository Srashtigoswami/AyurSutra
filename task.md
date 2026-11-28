# AyurSutra — Task Checklist

## Phase 1: Initial Working Application
- [x] Inspect workspace
- [x] Create technical specification files (requirements, features, design, database-design, api-design, task)
- [x] Initialize React + Vite frontend
- [x] Initialize Spring Boot + Maven backend
- [x] Configure MySQL connection with environment-based settings
- [x] Create `.env.example` and `.gitignore`
- [x] Create database schema SQL
- [x] Create JPA entities (Patient, User)
- [x] Create Patient repository, service, controller
- [x] Create DTOs and validation
- [x] Create global exception handler
- [x] Implement health-check endpoint
- [x] Implement patient CRUD endpoints
- [x] Build shared frontend layout (sidebar, topbar)
- [x] Build dashboard shell page
- [x] Build patient list page with search and pagination
- [x] Build patient registration form
- [x] Build patient profile view
- [x] Build patient edit form
- [x] Connect frontend to backend APIs via Axios
- [x] Add backend validation tests
- [x] Run backend build and tests
- [x] Run frontend build
- [x] Fix any errors found

## Phase 2: Authentication & Role-Based Workstations
- [x] Build role-based clinical login page (Physician, Front Desk, Therapist, Admin) matching Stitch Screen 2
- [x] Add real-time password strength meter & AYUSH encryption compliance indicators
- [x] Seed default user logins for all clinical roles with BCrypt hashing (DataInitializer)
- [x] Implement JWT authentication & validation (JJWT 0.12.5 + Spring Security 6)
- [x] Implement UserPrincipal & Custom UserDetailsServiceImpl
- [x] Create login & me endpoint (AuthController: /api/auth/login, /api/auth/me, /api/auth/logout)
- [x] Add BCrypt password hashing & authentication filter
- [x] Implement role-based endpoint authorization & SecurityConfig

## Phase 3: Clinical Workflow & Stitch UI Parity
- [x] Public Landing Page with therapeutic catalog & Get Started CTA (Screen 1)
- [x] Executive Dashboard with live shifts, Panchakarma room schedule & metrics (Screen 3)
- [x] Patient Directory & Admission slide-over drawer (Screen 4)
- [x] Longitudinal Patient Profile with Prakriti & Therapy timeline (Screen 5)
- [x] Astavidha Pariksha & Ayurvedic Assessment Console with Dosha Radar (Screen 6)
  - [x] Assessment entity, repository, service, and controller (/api/assessments)
  - [x] Prakriti, Vikriti, Astavidha Pariksha fields & Digital Sign-off logic
- [x] 3-Phase Panchakarma Treatment Plan Builder with Physician Sign-off (Screen 7)
  - [x] TreatmentPlan & PlanTherapy entities, repositories, service, and controller (/api/treatment-plans)
  - [x] Physician role mandate for treatment plan approval
- [x] Droni Chamber Matrix & Dynamic Therapy Calendar with Conflict Alert (Screen 8)
  - [x] TherapySession & Room entities, repositories, service, and controller (/api/sessions, /api/rooms)
  - [x] Room and therapist double-booking conflict detection engine
- [x] Therapist Roster & Fatigue Buffer Management Console (Screen 9)
  - [x] Therapist entity, repository, service, and controller (/api/therapists)
  - [x] Shift timers and daily fatigue buffer enforcement
- [x] Botanical & Rasashala Medicine Dispensary Ledger (Screen 10)
- [x] Follow-Up & Paschat-Karma Recovery Outcome Tracker (Screen 11)

## Phase 4: Operations & Integrations
- [x] Dispensary stock ledger with batch IDs, units, daily burn & expiry tracking
  - [x] Medicine & MedicineTransaction entities, repositories, service, and controller (/api/medicines)
  - [x] Atomic stock transaction ledger with insufficient inventory validation
- [x] Low-stock and 90-day expiry alert queries
- [x] Follow-up queue with VAS pain scale, Agni status, and Samsarjana Krama checklist
  - [x] FollowUp entity, repository, service, and controller (/api/follow-ups)
  - [x] Review outcome recording & status completion
- [x] Executive Dashboard real-time KPI aggregations & live chamber matrix (/api/dashboard/summary, /api/dashboard/live-chambers)
- [x] Complete frontend service client bindings for all modules

## Phase 5: Stabilization & Verification
- [x] Frontend production bundle compilation verification (`npm run build`)
- [x] Backend test execution with full MockMvc test suite (`mvn test`)
- [x] Comprehensive validation testing (Auth, Patients, Assessments, Plans, Scheduling, Medicines, Follow-Ups, Dashboard)
- [x] Error handling review
- [x] Final task.md update
