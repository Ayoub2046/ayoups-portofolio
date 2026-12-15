-- ==============================================================================
-- Run this quick SQL snippet in Supabase SQL Editor to grant role permissions
-- for your new Publishable (anon) and Secret (service_role) API keys.
-- ==============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- Public portfolio read access (RLS policies remain active)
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

-- Allow visitors to submit the contact form
GRANT INSERT ON public.contact_messages TO anon, authenticated;

-- Full management privileges for authenticated Admin & server Secret key
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL PRIVILEGES ON TABLES TO service_role;
