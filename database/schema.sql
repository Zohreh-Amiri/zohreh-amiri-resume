-- =============================================================================
-- Zohreh Amiri Sardari Personal Academic & CMS Platform
-- PostgreSQL Production Database Schema & Migrations
-- Compatible with PostgreSQL 14+, Neon, Supabase, Railway, AWS RDS
-- =============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USER ROLES ENUM
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('superadmin', 'editor', 'author', 'moderator');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS admin_users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'editor',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index on email for fast authentication lookups
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- 3. SITE SETTINGS & METADATA TABLE
CREATE TABLE IF NOT EXISTS site_settings (
    id SERIAL PRIMARY KEY,
    site_name VARCHAR(255) NOT NULL,
    professional_headline TEXT NOT NULL,
    hero_statement TEXT NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    location VARCHAR(255) NOT NULL,
    scholar_url VARCHAR(500),
    linkedin_url VARCHAR(500),
    orcid_url VARCHAR(500),
    research_gate_url VARCHAR(500),
    github_url VARCHAR(500),
    cv_pdf_url VARCHAR(500) NOT NULL,
    default_og_image VARCHAR(500),
    allow_comments BOOLEAN NOT NULL DEFAULT TRUE,
    meta_description TEXT NOT NULL,
    meta_keywords TEXT[] DEFAULT '{}',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. BIOGRAPHY TABLE
CREATE TABLE IF NOT EXISTS biography (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    academic_title VARCHAR(255) NOT NULL,
    hero_subtitle VARCHAR(500) NOT NULL,
    short_bio TEXT NOT NULL,
    full_bio JSONB NOT NULL,
    research_philosophy TEXT NOT NULL,
    current_institution VARCHAR(255) NOT NULL,
    current_department VARCHAR(255) NOT NULL,
    current_program VARCHAR(255) NOT NULL,
    scholarship_details TEXT NOT NULL,
    doctoral_period VARCHAR(100) NOT NULL,
    doctoral_gpa VARCHAR(50) NOT NULL,
    exam_passed_date VARCHAR(100) NOT NULL,
    exam_scope JSONB NOT NULL,
    master_institution VARCHAR(255) NOT NULL,
    master_degree VARCHAR(255) NOT NULL,
    master_period VARCHAR(100) NOT NULL,
    master_gpa VARCHAR(50) NOT NULL,
    master_thesis_title TEXT NOT NULL,
    bachelor_institution VARCHAR(255) NOT NULL,
    bachelor_degree VARCHAR(255) NOT NULL,
    bachelor_period VARCHAR(100) NOT NULL,
    portrait_url VARCHAR(500) NOT NULL,
    cv_download_url VARCHAR(500) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. EDUCATION RECORDS
CREATE TABLE IF NOT EXISTS education (
    id VARCHAR(64) PRIMARY KEY,
    degree VARCHAR(255) NOT NULL,
    institution VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    period VARCHAR(100) NOT NULL,
    gpa VARCHAR(50),
    funding TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Completed',
    thesis_title TEXT,
    thesis_supervisor VARCHAR(255),
    thesis_abstract TEXT,
    thesis_methodology TEXT,
    grant_info TEXT,
    exam_details TEXT,
    highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. PROFESSIONAL & TEACHING EXPERIENCE
CREATE TABLE IF NOT EXISTS experience (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organization VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    period VARCHAR(100) NOT NULL,
    role_type VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    subjects_or_focus JSONB DEFAULT '[]'::jsonb,
    evaluation_notes TEXT,
    responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. ACADEMIC PUBLICATIONS TABLE
CREATE TABLE IF NOT EXISTS publications (
    id VARCHAR(64) PRIMARY KEY,
    title TEXT NOT NULL,
    authors JSONB NOT NULL DEFAULT '[]'::jsonb,
    journal VARCHAR(255) NOT NULL,
    year INT NOT NULL,
    volume VARCHAR(50),
    issue VARCHAR(50),
    article_number VARCHAR(50),
    indexing JSONB NOT NULL DEFAULT '[]'::jsonb,
    subject_area VARCHAR(255) NOT NULL,
    citations_count INT NOT NULL DEFAULT 0,
    doi VARCHAR(255),
    abstract TEXT NOT NULL,
    external_link VARCHAR(500),
    pdf_url VARCHAR(500),
    status VARCHAR(50) NOT NULL DEFAULT 'published',
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. RESEARCH PROJECTS & WORKING PAPERS TABLE
CREATE TABLE IF NOT EXISTS research_projects (
    id VARCHAR(64) PRIMARY KEY,
    title TEXT NOT NULL,
    collaborators JSONB DEFAULT '[]'::jsonb,
    status VARCHAR(50) NOT NULL DEFAULT 'working_paper',
    status_label VARCHAR(100) NOT NULL,
    methodology JSONB NOT NULL DEFAULT '[]'::jsonb,
    abstract TEXT NOT NULL,
    target_journal VARCHAR(255),
    context VARCHAR(255) NOT NULL,
    pending_work TEXT,
    display_order INT NOT NULL DEFAULT 0,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. DOCTORAL RESEARCH AGENDA TABLE
CREATE TABLE IF NOT EXISTS doctoral_agenda (
    id VARCHAR(64) PRIMARY KEY,
    theme VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
    status VARCHAR(100) NOT NULL DEFAULT 'Active Exploration',
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. TECHNICAL SKILLS TABLE
CREATE TABLE IF NOT EXISTS skills (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    proficiency_label VARCHAR(100) NOT NULL,
    description TEXT,
    tools JSONB NOT NULL DEFAULT '[]'::jsonb,
    display_order INT NOT NULL DEFAULT 0
);

-- 11. CERTIFICATIONS & PROFESSIONAL DEVELOPMENT
CREATE TABLE IF NOT EXISTS certifications (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    year VARCHAR(50),
    description TEXT NOT NULL,
    level VARCHAR(100) NOT NULL,
    verified BOOLEAN NOT NULL DEFAULT TRUE,
    certificate_url VARCHAR(500)
);

-- 12. PORTFOLIO & INDUSTRY PROJECTS
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    problem_statement TEXT NOT NULL,
    objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
    my_role VARCHAR(255) NOT NULL,
    methodology TEXT NOT NULL,
    tools JSONB NOT NULL DEFAULT '[]'::jsonb,
    analytical_process JSONB NOT NULL DEFAULT '[]'::jsonb,
    verified_results TEXT,
    practical_implications TEXT NOT NULL,
    featured BOOLEAN NOT NULL DEFAULT TRUE,
    status VARCHAR(50) NOT NULL DEFAULT 'published',
    cover_image_url VARCHAR(500),
    pdf_report_url VARCHAR(500),
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index on project slug for instantaneous public routing
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);

-- 13. BLOG ARTICLES TABLE
CREATE TABLE IF NOT EXISTS blog_posts (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    subtitle VARCHAR(500),
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover_image_url VARCHAR(500),
    reading_time_minutes INT NOT NULL DEFAULT 5,
    categories JSONB NOT NULL DEFAULT '[]'::jsonb,
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    author VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'published',
    published_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE,
    seo_title VARCHAR(255),
    seo_description TEXT
);

-- Index on blog slug for rapid article lookup
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_published ON blog_posts(status, published_at DESC);

-- 14. COMMENTS MODERATION QUEUE TABLE
CREATE TABLE IF NOT EXISTS comments (
    id VARCHAR(64) PRIMARY KEY,
    post_id VARCHAR(64) NOT NULL,
    post_title VARCHAR(255) NOT NULL,
    author_name VARCHAR(255) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'spam', 'rejected'
    admin_reply TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_comments_post_approved ON comments(post_id, status);

-- 15. MEDIA LIBRARY TABLE
CREATE TABLE IF NOT EXISTS media (
    id VARCHAR(64) PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    size_bytes BIGINT NOT NULL,
    url VARCHAR(500) NOT NULL,
    title VARCHAR(255) NOT NULL,
    alt_text VARCHAR(500) NOT NULL,
    caption TEXT,
    category VARCHAR(50) NOT NULL DEFAULT 'Image',
    album VARCHAR(100) DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 16. CONTACT INQUIRIES INBOX TABLE
CREATE TABLE IF NOT EXISTS inquiries (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_inquiries_unread ON inquiries(is_read, created_at DESC);
