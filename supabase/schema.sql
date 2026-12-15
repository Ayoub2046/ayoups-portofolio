-- ==============================================================================
-- Ayuob Adan Abdi — 3D Portfolio & Admin Dashboard
-- Supabase PostgreSQL Schema + Row Level Security (RLS) + Storage Bucket
-- Run this first in the Supabase SQL Editor, then run supabase/seed.sql.
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profile Table (Single-row personal identity & biography)
CREATE TABLE IF NOT EXISTS public.profile (
  id TEXT PRIMARY KEY DEFAULT 'main',
  full_name TEXT NOT NULL,
  monogram TEXT NOT NULL DEFAULT 'AA',
  headline TEXT NOT NULL,
  tagline TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'Somalia',
  birth_place TEXT NOT NULL DEFAULT 'Mogadishu, Somalia',
  birth_year INTEGER NOT NULL DEFAULT 2003,
  current_location TEXT NOT NULL DEFAULT 'Baidoa, Somalia',
  profession TEXT NOT NULL,
  university TEXT NOT NULL,
  faculty TEXT NOT NULL,
  department TEXT NOT NULL,
  campus TEXT NOT NULL,
  enrollment_date TEXT NOT NULL,
  primary_language TEXT NOT NULL DEFAULT 'Somali',
  english_proficiency TEXT NOT NULL DEFAULT 'B2',
  short_bio TEXT NOT NULL,
  extended_bio TEXT NOT NULL,
  career_vision TEXT NOT NULL,
  personal_email TEXT NOT NULL,
  company_email TEXT NOT NULL,
  github_url TEXT NOT NULL,
  huggingface_url TEXT NOT NULL,
  company_url TEXT NOT NULL,
  linkedin_url TEXT DEFAULT '',
  x_url TEXT DEFAULT '',
  cv_url TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  availability_badge TEXT NOT NULL DEFAULT 'Open to AI Research, Collaborations & Tech Opportunities',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  number_label TEXT NOT NULL DEFAULT '01',
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'In Development',
  summary TEXT NOT NULL,
  impact TEXT NOT NULL DEFAULT '',
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  github_url TEXT DEFAULT '',
  live_url TEXT DEFAULT '',
  huggingface_url TEXT DEFAULT '',
  dataset_url TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Experiences & Leadership Table
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization TEXT NOT NULL,
  role TEXT NOT NULL,
  period TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Engineering',
  description TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  website_url TEXT DEFAULT '',
  slogan TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Education Table
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  faculty TEXT DEFAULT '',
  location TEXT NOT NULL,
  period TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Ongoing',
  coursework JSONB NOT NULL DEFAULT '[]'::jsonb,
  learning_interests JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Academic Publications Table
CREATE TABLE IF NOT EXISTS public.publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  venue TEXT NOT NULL,
  published_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Published',
  abstract TEXT NOT NULL,
  research_areas JSONB NOT NULL DEFAULT '[]'::jsonb,
  authors TEXT NOT NULL DEFAULT 'Ayuob Adan Abdi',
  doi TEXT DEFAULT '',
  publication_url TEXT DEFAULT '',
  volume_issue TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Achievements, Conferences & Programs Table
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  badge TEXT NOT NULL,
  date_label TEXT NOT NULL,
  location TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Conference',
  description TEXT NOT NULL,
  note TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Technical Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'code',
  skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  focus_note TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Research Interests Table
CREATE TABLE IF NOT EXISTS public.research_interests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  domain TEXT NOT NULL DEFAULT 'AI & NLP',
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Entrepreneurship, Venture & Community Impact Table (Single-row JSON-rich config)
CREATE TABLE IF NOT EXISTS public.ventures (
  id TEXT PRIMARY KEY DEFAULT 'jsom-tech',
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  founded TEXT NOT NULL,
  headquarters TEXT NOT NULL,
  website TEXT NOT NULL,
  email TEXT NOT NULL,
  industry TEXT NOT NULL,
  slogan TEXT NOT NULL,
  vision TEXT NOT NULL,
  summary TEXT NOT NULL,
  services JSONB NOT NULL DEFAULT '[]'::jsonb,
  earlier_journey_title TEXT NOT NULL,
  earlier_journey_story TEXT NOT NULL,
  community_impact JSONB NOT NULL DEFAULT '[]'::jsonb,
  career_goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- Row Level Security (RLS) Policies
-- ==============================================================================

ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ventures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read policies for portfolio content
CREATE POLICY "Public read profile" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Public read education" ON public.education FOR SELECT USING (true);
CREATE POLICY "Public read publications" ON public.publications FOR SELECT USING (true);
CREATE POLICY "Public read achievements" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Public read skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public read research_interests" ON public.research_interests FOR SELECT USING (true);
CREATE POLICY "Public read ventures" ON public.ventures FOR SELECT USING (true);

-- Anyone can submit a contact message
CREATE POLICY "Public insert contact_messages" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

-- Authenticated admin users have full access to manage all tables
CREATE POLICY "Admin full profile" ON public.profile FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full experiences" ON public.experiences FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full education" ON public.education FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full publications" ON public.publications FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full achievements" ON public.achievements FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full skills" ON public.skills FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full research_interests" ON public.research_interests FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full ventures" ON public.ventures FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full contact_messages" ON public.contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ==============================================================================
-- Storage Bucket for Portfolio Media (Avatars, Project Covers, CV PDF)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read portfolio-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Authenticated upload portfolio-media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media');

CREATE POLICY "Authenticated delete portfolio-media"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'portfolio-media');

-- ==============================================================================
-- Explicit Role Grants (required for Supabase Publishable & Secret API keys)
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT SELECT ON
  public.profile,
  public.projects,
  public.experiences,
  public.education,
  public.publications,
  public.achievements,
  public.skills,
  public.research_interests,
  public.ventures
TO anon, authenticated;

GRANT INSERT ON public.contact_messages TO anon, authenticated;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL PRIVILEGES ON TABLES TO service_role;
