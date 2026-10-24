-- Harden SECURITY DEFINER functions (empty search_path + revoke EXECUTE from PUBLIC/anon)
-- and add advisor-recommended RLS filter indexes.

-- 1. Split anon vs authenticated insert policies on admission tables so anon never executes staff RBAC helpers
DROP POLICY IF EXISTS admission_applications_insert ON public.admission_applications;
CREATE POLICY admission_applications_anon_insert ON public.admission_applications
  FOR INSERT TO anon
  WITH CHECK (status IN ('Draft', 'Submitted') AND user_id IS NULL);

CREATE POLICY admission_applications_auth_insert ON public.admission_applications
  FOR INSERT TO authenticated
  WITH CHECK (
    status IN ('Draft', 'Submitted')
    AND (
      user_id IS NULL
      OR user_id = (SELECT auth.uid())
      OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
    )
  );

DROP POLICY IF EXISTS app_edu_insert ON public.application_education_history;
CREATE POLICY app_edu_anon_insert ON public.application_education_history
  FOR INSERT TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY app_edu_auth_insert ON public.application_education_history
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id IS NULL
    OR user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

DROP POLICY IF EXISTS app_docs_insert ON public.application_documents;
CREATE POLICY app_docs_anon_insert ON public.application_documents
  FOR INSERT TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY app_docs_auth_insert ON public.application_documents
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id IS NULL
    OR user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

-- 2. Lock down SECURITY DEFINER functions with SET search_path = '' and REVOKE EXECUTE from PUBLIC & anon
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT up.role
  FROM public.user_profiles AS up
  WHERE up.id = auth.uid()
    AND up.status = 'Active'
  LIMIT 1
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(public.current_user_role() = 'admin', false)
$$;

CREATE OR REPLACE FUNCTION public.is_staff_role(allowed_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(public.current_user_role() = ANY(allowed_roles), false)
$$;

CREATE OR REPLACE FUNCTION public.has_any_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles AS up WHERE up.role = 'admin'
  )
$$;

REVOKE EXECUTE ON FUNCTION public.current_user_role() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_staff_role(TEXT[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.has_any_admin() FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.current_user_role() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff_role(TEXT[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_any_admin() TO authenticated;

-- 3. Add missing RLS policy filter indexes flagged by InsForge Advisor
CREATE INDEX IF NOT EXISTS idx_user_profiles_status ON public.user_profiles(status);
CREATE INDEX IF NOT EXISTS idx_clinical_logbook_entries_verification_status ON public.clinical_logbook_entries(verification_status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON public.contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_email ON public.contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_programme_inquiries_email ON public.programme_inquiries(email);
CREATE INDEX IF NOT EXISTS idx_programme_inquiries_full_name ON public.programme_inquiries(full_name);
CREATE INDEX IF NOT EXISTS idx_library_resources_available_copies ON public.library_resources(available_copies);
CREATE INDEX IF NOT EXISTS idx_library_resources_total_copies ON public.library_resources(total_copies);
