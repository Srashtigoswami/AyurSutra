# AyurSutra — Database Design

## Entity-Relationship Summary

```
User (1) ──── (0..*) Assessment
Patient (1) ──── (0..*) Assessment
Patient (1) ──── (0..*) TreatmentPlan
TreatmentPlan (1) ──── (1..*) PlanTherapy
TreatmentPlan (1) ──── (0..*) TherapySession
TherapySession (1) ──── (0..1) SessionRecord
Therapist (1) ──── (0..*) TherapySession
Room (1) ──── (0..*) TherapySession
Medicine (1) ──── (0..*) MedicineTransaction
Patient (1) ──── (0..*) FollowUp
```

---

## Tables

### users
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| username | VARCHAR(50) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| full_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | UNIQUE |
| role | ENUM('ADMIN','RECEPTIONIST','PHYSICIAN','THERAPIST') | NOT NULL |
| active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_users_username`, `idx_users_role`

### patients
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| patient_id | VARCHAR(20) | UNIQUE, NOT NULL (e.g. AYS-00001) |
| first_name | VARCHAR(50) | NOT NULL |
| last_name | VARCHAR(50) | NOT NULL |
| date_of_birth | DATE | NOT NULL |
| gender | ENUM('MALE','FEMALE','OTHER') | NOT NULL |
| phone | VARCHAR(15) | NOT NULL |
| email | VARCHAR(100) | |
| address | TEXT | |
| emergency_contact_name | VARCHAR(100) | |
| emergency_contact_phone | VARCHAR(15) | |
| blood_group | VARCHAR(5) | |
| medical_history | TEXT | |
| allergies | TEXT | |
| registered_by | BIGINT | FK → users(id) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_patients_patient_id`, `idx_patients_name` (first_name, last_name), `idx_patients_phone`

### assessments
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| patient_id | BIGINT | FK → patients(id), NOT NULL |
| physician_id | BIGINT | FK → users(id), NOT NULL |
| prakriti | VARCHAR(100) | |
| vikriti | VARCHAR(100) | |
| medical_history_notes | TEXT | |
| allergies | TEXT | |
| observations | TEXT | |
| assessment_date | DATE | NOT NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_assessments_patient`, `idx_assessments_physician`

### treatment_plans
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| patient_id | BIGINT | FK → patients(id), NOT NULL |
| assessment_id | BIGINT | FK → assessments(id) |
| physician_id | BIGINT | FK → users(id), NOT NULL |
| diagnosis_summary | TEXT | |
| status | ENUM('DRAFT','PENDING_APPROVAL','APPROVED','ACTIVE','COMPLETED','CANCELLED') | DEFAULT 'DRAFT' |
| notes | TEXT | |
| approved_at | TIMESTAMP | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_tp_patient`, `idx_tp_status`, `idx_tp_physician`

### plan_therapies
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| treatment_plan_id | BIGINT | FK → treatment_plans(id), NOT NULL |
| therapy_type | ENUM('ABHYANGA','SWEDANA','VIRECHANA','BASTI','NASYA','SHIRODHARA') | NOT NULL |
| sequence_order | INT | NOT NULL |
| planned_start_date | DATE | |
| planned_end_date | DATE | |
| duration_minutes | INT | NOT NULL |
| frequency | VARCHAR(50) | (e.g. "daily", "alternate days") |
| instructions | TEXT | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

### therapists
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| user_id | BIGINT | FK → users(id), UNIQUE |
| specializations | VARCHAR(255) | |
| experience_years | INT | |
| phone | VARCHAR(15) | |
| available | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

### rooms
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| room_name | VARCHAR(50) | UNIQUE, NOT NULL |
| room_type | VARCHAR(50) | |
| capacity | INT | DEFAULT 1 |
| active | BOOLEAN | DEFAULT TRUE |

### therapy_sessions
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| treatment_plan_id | BIGINT | FK → treatment_plans(id), NOT NULL |
| plan_therapy_id | BIGINT | FK → plan_therapies(id), NOT NULL |
| patient_id | BIGINT | FK → patients(id), NOT NULL |
| therapist_id | BIGINT | FK → therapists(id) |
| room_id | BIGINT | FK → rooms(id) |
| session_date | DATE | NOT NULL |
| start_time | TIME | NOT NULL |
| end_time | TIME | NOT NULL |
| status | ENUM('SCHEDULED','COMPLETED','MISSED','CANCELLED') | DEFAULT 'SCHEDULED' |
| cancellation_reason | TEXT | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_ts_date_therapist` (session_date, therapist_id), `idx_ts_date_room` (session_date, room_id), `idx_ts_patient`, `idx_ts_status`

### session_records
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| session_id | BIGINT | FK → therapy_sessions(id), UNIQUE, NOT NULL |
| recorded_by | BIGINT | FK → users(id), NOT NULL |
| observations | TEXT | |
| patient_response | TEXT | |
| complications | TEXT | |
| completed_at | TIMESTAMP | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

### medicines
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| name | VARCHAR(100) | NOT NULL |
| description | TEXT | |
| unit | VARCHAR(20) | NOT NULL (e.g. ml, gm, tablets) |
| stock_quantity | DECIMAL(10,2) | DEFAULT 0, NOT NULL |
| reorder_level | DECIMAL(10,2) | DEFAULT 10 |
| batch_number | VARCHAR(50) | |
| expiry_date | DATE | |
| supplier_name | VARCHAR(100) | |
| supplier_contact | VARCHAR(50) | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_medicines_name`, `idx_medicines_expiry`

### medicine_transactions
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| medicine_id | BIGINT | FK → medicines(id), NOT NULL |
| transaction_type | ENUM('ADDITION','DEDUCTION') | NOT NULL |
| quantity | DECIMAL(10,2) | NOT NULL |
| reason | VARCHAR(255) | |
| performed_by | BIGINT | FK → users(id), NOT NULL |
| transaction_date | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Indexes**: `idx_mt_medicine`, `idx_mt_date`

### follow_ups
| Column | Type | Constraints |
|--------|------|-------------|
| id | BIGINT | PK, AUTO_INCREMENT |
| patient_id | BIGINT | FK → patients(id), NOT NULL |
| physician_id | BIGINT | FK → users(id), NOT NULL |
| scheduled_date | DATE | NOT NULL |
| follow_up_type | VARCHAR(50) | |
| notes | TEXT | |
| outcome | TEXT | |
| next_steps | TEXT | |
| status | ENUM('SCHEDULED','COMPLETED','MISSED','CANCELLED') | DEFAULT 'SCHEDULED' |
| completed_at | TIMESTAMP | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP |

**Indexes**: `idx_fu_patient`, `idx_fu_date`, `idx_fu_status`
