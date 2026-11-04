-- Migration: 00001_initial_schema.sql
-- Thrivo 2.0 - Core Schema & Security Policies

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- TYPES
-- ==========================================

CREATE TYPE public.escrow_status_enum AS ENUM (
    'funds_deposited',
    'milestone_1_released',
    'completed',
    'disputed'
);

-- ==========================================
-- TABLES
-- ==========================================

-- 1. Core User Model Ledger (users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(512),
    -- Role flags bitmask: [Founder, Creator, Investor, Consumer]
    role_flags BIT(4) NOT NULL DEFAULT B'0001', 
    is_verified BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
CREATE INDEX idx_users_email ON public.users(email);

-- 2. Founder Profiles
CREATE TABLE public.founder_profiles (
    id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    legal_entity_identifier VARCHAR(100),
    funding_goal NUMERIC(15, 2),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2a. Founder Pitch Metrics (Sensitive)
CREATE TABLE public.founder_pitch_metrics (
    founder_id UUID PRIMARY KEY REFERENCES public.founder_profiles(id) ON DELETE CASCADE,
    pitch_deck_url VARCHAR(2048),
    current_mrr NUMERIC(15, 2),
    cac NUMERIC(15, 2),
    ltv NUMERIC(15, 2),
    runway_months INT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. Creator Profiles
CREATE TABLE public.creator_profiles (
    id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    display_name VARCHAR(255) NOT NULL,
    niche_category VARCHAR(100),
    audience_size INT,
    engagement_rate NUMERIC(5, 2),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 4. Investor Profiles
CREATE TABLE public.investor_profiles (
    id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    firm_name VARCHAR(255),
    accreditation_status BOOLEAN DEFAULT false,
    signed_nda BOOLEAN DEFAULT false,
    investment_thesis TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 5. Match Deals / Escrow Ledger
CREATE TABLE public.escrow_deals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID REFERENCES public.users(id) NOT NULL,
    founder_id UUID REFERENCES public.users(id) NOT NULL,
    contracted_amount NUMERIC(12, 2) NOT NULL,
    escrow_status public.escrow_status_enum NOT NULL DEFAULT 'funds_deposited',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
CREATE INDEX idx_escrow_deals_creator ON public.escrow_deals(creator_id);
CREATE INDEX idx_escrow_deals_founder ON public.escrow_deals(founder_id);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founder_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founder_pitch_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escrow_deals ENABLE ROW LEVEL SECURITY;

-- users policies
CREATE POLICY "Users can read their own profile"
    ON public.users FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.users FOR UPDATE
    USING (auth.uid() = id);

-- founder_profiles policies
CREATE POLICY "Public can view basic founder profiles"
    ON public.founder_profiles FOR SELECT
    USING (true);

CREATE POLICY "Founders can manage their own profile"
    ON public.founder_profiles FOR ALL
    USING (auth.uid() = id);

-- founder_pitch_metrics policies (Strictly protected)
CREATE POLICY "Founders can manage their own pitch metrics"
    ON public.founder_pitch_metrics FOR ALL
    USING (auth.uid() = founder_id);

CREATE POLICY "NDA-signed investors can view pitch metrics"
    ON public.founder_pitch_metrics FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.investor_profiles 
            WHERE id = auth.uid() AND signed_nda = true
        )
        AND 
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND (role_flags & B'0010') = B'0010'
        )
    );

-- creator_profiles policies
CREATE POLICY "Public can view verified creator profiles"
    ON public.creator_profiles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE id = public.creator_profiles.id AND is_verified = true
        )
    );

CREATE POLICY "Creators can manage their own profile"
    ON public.creator_profiles FOR ALL
    USING (auth.uid() = id);

-- investor_profiles policies
CREATE POLICY "Founders can view investor profiles"
    ON public.investor_profiles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND (role_flags & B'1000') = B'1000'
        )
    );

CREATE POLICY "Investors can manage their own profile"
    ON public.investor_profiles FOR ALL
    USING (auth.uid() = id);

-- escrow_deals policies
CREATE POLICY "Participants can view their deals"
    ON public.escrow_deals FOR SELECT
    USING (auth.uid() = creator_id OR auth.uid() = founder_id);

CREATE POLICY "Participants can manage their deals"
    ON public.escrow_deals FOR ALL
    USING (auth.uid() = creator_id OR auth.uid() = founder_id);
