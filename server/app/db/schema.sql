-- =============================================================================
-- PHARMACEUTICAL QUALITY MANAGEMENT SYSTEM (QMS) - POSTGRESQL DATABASE SCHEMA
-- Compliance Standard: FDA 21 CFR Part 211.198, 21 CFR Part 11 & EU GMP Annex 11
-- Target Environment: PostgreSQL 15+
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 1. ROLES & USERS TABLES
-- -----------------------------------------------------------------------------
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO roles (name, description) VALUES
('QA Director', 'Full authorization for complaint sign-off, CAPA closure, and regulatory reporting'),
('QA Manager', 'Triage, investigation assignment, and CAPA creation'),
('QC Analyst', 'Analytical lab testing and retain sample evaluation'),
('Regulatory Officer', 'FDA/EMA adverse event reporting and health hazard evaluation');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_id UUID REFERENCES roles(id) ON DELETE SET NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    department VARCHAR(100) DEFAULT 'Quality Assurance',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 2. CUSTOMERS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_code VARCHAR(50) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    customer_type VARCHAR(50) NOT NULL, -- Hospital, Distributor, Retail Pharmacy, Government Agency
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    address TEXT,
    country VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 3. PRODUCTS & BATCHES TABLES (API & Finished Dosage Forms)
-- -----------------------------------------------------------------------------
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_code VARCHAR(50) UNIQUE NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_type VARCHAR(50) NOT NULL, -- API (Active Ingredient) | FDF (Finished Dosage Form)
    dosage_form VARCHAR(100), -- Bulk Powder, Tablet, Capsule, Pre-filled Syringe
    strength_grade VARCHAR(100), -- 500 mg, 99.5% USP Grade
    therapeutic_category VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    batch_number VARCHAR(100) NOT NULL,
    mfg_date DATE,
    exp_date DATE,
    mfg_site VARCHAR(150) DEFAULT 'Main Production Facility',
    batch_size VARCHAR(50),
    batch_status VARCHAR(50) DEFAULT 'Released', -- Released, Quarantined, Recalled
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_product_batch UNIQUE (product_id, batch_number)
);

-- -----------------------------------------------------------------------------
-- 4. COMPLAINTS TABLE (Core Master Table)
-- -----------------------------------------------------------------------------
CREATE TABLE complaints (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    complaint_number VARCHAR(50) UNIQUE NOT NULL, -- Format: CMP-YYYY-XXXX
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    complaint_source VARCHAR(100), -- Hospital, Distributor, Direct Customer, Regulatory Body
    customer_name VARCHAR(255),
    
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(255),
    product_strength VARCHAR(100),
    
    batch_id UUID REFERENCES batches(id) ON DELETE SET NULL,
    batch_number VARCHAR(100),
    mfg_date DATE,
    exp_date DATE,
    quantity_affected VARCHAR(100),
    
    complaint_type VARCHAR(100), -- Packaging Defect, Contamination, OOS Assay, Labeling Error
    complaint_date DATE,
    detailed_description TEXT,
    
    severity VARCHAR(50) DEFAULT 'Pending Triage', -- Critical, Major, Minor, Pending Triage
    priority VARCHAR(50) DEFAULT 'Medium', -- High, Medium, Low
    status VARCHAR(50) DEFAULT 'Pending Triage', -- Pending Triage, Under Investigation, CAPA Pending, Closed
    
    is_health_hazard BOOLEAN DEFAULT FALSE,
    risk_score VARCHAR(50),
    
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 5. AI EXTRACTIONS & DUPLICATE CHECKS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE ai_extractions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    complaint_id UUID REFERENCES complaints(id) ON DELETE CASCADE,
    raw_text TEXT NOT NULL,
    extracted_json JSONB NOT NULL,
    defect_classification VARCHAR(150),
    risk_assessment_summary TEXT,
    capa_recommendations JSONB,
    completeness_score NUMERIC(5,2), -- 0.00 to 100.00%
    is_possible_duplicate BOOLEAN DEFAULT FALSE,
    duplicate_match_complaint_id UUID REFERENCES complaints(id),
    confidence_score NUMERIC(4,3) DEFAULT 0.95,
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 6. COMPLAINT ATTACHMENTS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE complaint_attachments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(100) NOT NULL, -- application/pdf, image/png, text/plain, message/rfc822
    file_size_bytes BIGINT,
    storage_path TEXT NOT NULL,
    extracted_text TEXT,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 7. CAPA RECORDS TABLE (Corrective and Preventive Action)
-- -----------------------------------------------------------------------------
CREATE TABLE capa_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
    capa_number VARCHAR(50) UNIQUE NOT NULL, -- Format: CAPA-YYYY-XXXX
    root_cause_category VARCHAR(100), -- Man, Machine, Material, Method, Environment
    root_cause_analysis TEXT,
    corrective_action TEXT,
    preventive_action TEXT,
    target_completion_date DATE,
    actual_completion_date DATE,
    status VARCHAR(50) DEFAULT 'Open', -- Open, In Progress, Verified, Closed
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 8. AUDIT LOGS TABLE (21 CFR Part 11 Immutable Ledger)
-- -----------------------------------------------------------------------------
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entity_name VARCHAR(50) NOT NULL, -- COMPLAINT, CAPA, BATCH
    entity_id UUID NOT NULL,
    action VARCHAR(50) NOT NULL, -- CREATE, UPDATE, STATUS_CHANGE, SIGN_OFF, AI_EXTRACTION
    performed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    performed_by_name VARCHAR(150),
    user_ip VARCHAR(50),
    previous_state JSONB,
    new_state JSONB,
    change_reason TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- -----------------------------------------------------------------------------
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE & SCALABILITY
-- -----------------------------------------------------------------------------
CREATE INDEX idx_complaints_complaint_number ON complaints(complaint_number);
CREATE INDEX idx_complaints_product_id ON complaints(product_id);
CREATE INDEX idx_complaints_batch_number ON complaints(batch_number);
CREATE INDEX idx_complaints_severity ON complaints(severity);
CREATE INDEX idx_complaints_status ON complaints(status);
CREATE INDEX idx_complaints_created_at ON complaints(created_at DESC);

CREATE INDEX idx_batches_batch_number ON batches(batch_number);
CREATE INDEX idx_batches_product_id ON batches(product_id);

CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_name, entity_id);
CREATE INDEX idx_audit_logs_timestamp ON audit_logs(timestamp DESC);

CREATE INDEX idx_ai_extractions_complaint_id ON ai_extractions(complaint_id);
CREATE INDEX idx_capa_complaint_id ON capa_records(complaint_id);
