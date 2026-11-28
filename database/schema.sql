-- AyurSutra Database Schema
-- Run this script against your MySQL server to create the database and tables.

CREATE DATABASE IF NOT EXISTS ayursutra
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ayursutra;

-- ============================================
-- Users
-- ============================================
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    role ENUM('ADMIN', 'RECEPTIONIST', 'PHYSICIAN', 'THERAPIST') NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_username (username),
    INDEX idx_users_role (role)
) ENGINE=InnoDB;

-- ============================================
-- Patients
-- ============================================
CREATE TABLE patients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id VARCHAR(20) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('MALE', 'FEMALE', 'OTHER') NOT NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(15),
    blood_group VARCHAR(5),
    medical_history TEXT,
    allergies TEXT,
    registered_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_patients_patient_id (patient_id),
    INDEX idx_patients_name (first_name, last_name),
    INDEX idx_patients_phone (phone),
    CONSTRAINT fk_patients_registered_by FOREIGN KEY (registered_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- Assessments
-- ============================================
CREATE TABLE assessments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT NOT NULL,
    physician_id BIGINT NOT NULL,
    prakriti VARCHAR(100),
    vikriti VARCHAR(100),
    medical_history_notes TEXT,
    allergies TEXT,
    observations TEXT,
    assessment_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_assessments_patient (patient_id),
    INDEX idx_assessments_physician (physician_id),
    CONSTRAINT fk_assessments_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    CONSTRAINT fk_assessments_physician FOREIGN KEY (physician_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================
-- Treatment Plans
-- ============================================
CREATE TABLE treatment_plans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT NOT NULL,
    assessment_id BIGINT,
    physician_id BIGINT NOT NULL,
    diagnosis_summary TEXT,
    status ENUM('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'ACTIVE', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'DRAFT',
    notes TEXT,
    approved_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tp_patient (patient_id),
    INDEX idx_tp_status (status),
    INDEX idx_tp_physician (physician_id),
    CONSTRAINT fk_tp_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    CONSTRAINT fk_tp_assessment FOREIGN KEY (assessment_id) REFERENCES assessments(id) ON DELETE SET NULL,
    CONSTRAINT fk_tp_physician FOREIGN KEY (physician_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================
-- Plan Therapies
-- ============================================
CREATE TABLE plan_therapies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    treatment_plan_id BIGINT NOT NULL,
    therapy_type ENUM('ABHYANGA', 'SWEDANA', 'VIRECHANA', 'BASTI', 'NASYA', 'SHIRODHARA') NOT NULL,
    sequence_order INT NOT NULL,
    planned_start_date DATE,
    planned_end_date DATE,
    duration_minutes INT NOT NULL,
    frequency VARCHAR(50),
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pt_treatment_plan FOREIGN KEY (treatment_plan_id) REFERENCES treatment_plans(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- Therapists
-- ============================================
CREATE TABLE therapists (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    specializations VARCHAR(255),
    experience_years INT,
    phone VARCHAR(15),
    available BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_therapists_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- Rooms
-- ============================================
CREATE TABLE rooms (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(50) NOT NULL UNIQUE,
    room_type VARCHAR(50),
    capacity INT DEFAULT 1,
    active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- ============================================
-- Therapy Sessions
-- ============================================
CREATE TABLE therapy_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    treatment_plan_id BIGINT NOT NULL,
    plan_therapy_id BIGINT NOT NULL,
    patient_id BIGINT NOT NULL,
    therapist_id BIGINT,
    room_id BIGINT,
    session_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status ENUM('SCHEDULED', 'COMPLETED', 'MISSED', 'CANCELLED') NOT NULL DEFAULT 'SCHEDULED',
    cancellation_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_ts_date_therapist (session_date, therapist_id),
    INDEX idx_ts_date_room (session_date, room_id),
    INDEX idx_ts_patient (patient_id),
    INDEX idx_ts_status (status),
    CONSTRAINT fk_ts_treatment_plan FOREIGN KEY (treatment_plan_id) REFERENCES treatment_plans(id) ON DELETE CASCADE,
    CONSTRAINT fk_ts_plan_therapy FOREIGN KEY (plan_therapy_id) REFERENCES plan_therapies(id) ON DELETE CASCADE,
    CONSTRAINT fk_ts_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    CONSTRAINT fk_ts_therapist FOREIGN KEY (therapist_id) REFERENCES therapists(id) ON DELETE SET NULL,
    CONSTRAINT fk_ts_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- Session Records
-- ============================================
CREATE TABLE session_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id BIGINT NOT NULL UNIQUE,
    recorded_by BIGINT NOT NULL,
    observations TEXT,
    patient_response TEXT,
    complications TEXT,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_sr_session FOREIGN KEY (session_id) REFERENCES therapy_sessions(id) ON DELETE CASCADE,
    CONSTRAINT fk_sr_recorded_by FOREIGN KEY (recorded_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================
-- Medicines
-- ============================================
CREATE TABLE medicines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    unit VARCHAR(20) NOT NULL,
    stock_quantity DECIMAL(10,2) NOT NULL DEFAULT 0,
    reorder_level DECIMAL(10,2) DEFAULT 10,
    batch_number VARCHAR(50),
    expiry_date DATE,
    supplier_name VARCHAR(100),
    supplier_contact VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_medicines_name (name),
    INDEX idx_medicines_expiry (expiry_date)
) ENGINE=InnoDB;

-- ============================================
-- Medicine Transactions
-- ============================================
CREATE TABLE medicine_transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    medicine_id BIGINT NOT NULL,
    transaction_type ENUM('ADDITION', 'DEDUCTION') NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    reason VARCHAR(255),
    performed_by BIGINT NOT NULL,
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_mt_medicine (medicine_id),
    INDEX idx_mt_date (transaction_date),
    CONSTRAINT fk_mt_medicine FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE,
    CONSTRAINT fk_mt_performed_by FOREIGN KEY (performed_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================
-- Follow-ups
-- ============================================
CREATE TABLE follow_ups (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT NOT NULL,
    physician_id BIGINT NOT NULL,
    scheduled_date DATE NOT NULL,
    follow_up_type VARCHAR(50),
    notes TEXT,
    outcome TEXT,
    next_steps TEXT,
    status ENUM('SCHEDULED', 'COMPLETED', 'MISSED', 'CANCELLED') NOT NULL DEFAULT 'SCHEDULED',
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_fu_patient (patient_id),
    INDEX idx_fu_date (scheduled_date),
    INDEX idx_fu_status (status),
    CONSTRAINT fk_fu_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    CONSTRAINT fk_fu_physician FOREIGN KEY (physician_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================
-- Seed Data: Default Admin User
-- Password: admin123 (BCrypt hash)
-- ============================================
INSERT INTO users (username, password_hash, full_name, email, role)
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'System Administrator', 'admin@ayursutra.local', 'ADMIN');

-- Seed Rooms
INSERT INTO rooms (room_name, room_type) VALUES
('Panchakarma Room 1', 'PANCHAKARMA'),
('Panchakarma Room 2', 'PANCHAKARMA'),
('Consultation Room 1', 'CONSULTATION'),
('Therapy Room 1', 'THERAPY');
