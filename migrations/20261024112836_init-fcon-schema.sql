-- Fortune College of Nursing (FCON) Core Backend Schema & RLS Policies

-- =========================================================================
-- 1. USER PROFILES & RBAC HELPERS
-- =========================================================================

CREATE TABLE public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'applicant' CHECK (
    role IN (
      'applicant',
      'student',
      'clinical_instructor',
      'lecturer',
      'admissions_officer',
      'examination_officer',
      'finance_officer',
      'librarian',
      'student_affairs',
      'parent',
      'alumni',
      'admin'
    )
  ),
  avatar_url TEXT,
  avatar_key TEXT,
  title TEXT,
  student_id TEXT,
  applicant_id TEXT,
  department TEXT,
  specialization TEXT,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Suspended', 'Pending')),
  joined_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_student_id ON public.user_profiles(student_id);

CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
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
SET search_path = pg_catalog, public, pg_temp
AS $$
  SELECT COALESCE(public.current_user_role() = 'admin', false)
$$;

CREATE OR REPLACE FUNCTION public.is_staff_role(allowed_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
  SELECT COALESCE(public.current_user_role() = ANY(allowed_roles), false)
$$;

CREATE OR REPLACE FUNCTION public.has_any_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles AS up WHERE up.role = 'admin'
  )
$$;

CREATE TRIGGER trg_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.user_profiles FROM anon;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_profiles TO authenticated;

CREATE POLICY user_profiles_select_self_or_staff ON public.user_profiles
  FOR SELECT TO authenticated
  USING (
    id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer', 'examination_officer', 'finance_officer', 'student_affairs', 'lecturer', 'clinical_instructor'])
  );

CREATE POLICY user_profiles_insert_admin_or_bootstrap ON public.user_profiles
  FOR INSERT TO authenticated
  WITH CHECK (
    public.is_admin()
    OR (id = (SELECT auth.uid()) AND NOT public.has_any_admin() AND role = 'admin' AND status = 'Active')
    OR (id = (SELECT auth.uid()) AND role IN ('applicant', 'student', 'parent', 'alumni') AND status = 'Active')
  );

CREATE POLICY user_profiles_update_admin ON public.user_profiles
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY user_profiles_update_self ON public.user_profiles
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()))
  WITH CHECK (
    id = (SELECT auth.uid())
    AND role IN ('applicant', 'student', 'parent', 'alumni')
    AND status = 'Active'
  );

CREATE POLICY user_profiles_delete_admin ON public.user_profiles
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- =========================================================================
-- 2. CMS & PUBLIC INSTITUTIONAL TABLES (Public Read, Admin Write)
-- =========================================================================

CREATE TABLE public.institution_settings (
  id TEXT PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  name TEXT NOT NULL,
  motto TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp_number TEXT,
  logo_url TEXT,
  logo_key TEXT,
  admissions_email TEXT NOT NULL,
  support_email TEXT NOT NULL,
  office_hours TEXT NOT NULL,
  emergency_contact TEXT NOT NULL,
  accreditation_text TEXT NOT NULL,
  founded_year TEXT NOT NULL DEFAULT '1999',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_institution_settings_updated_at
  BEFORE UPDATE ON public.institution_settings
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.institution_settings ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.institution_settings FROM anon;
GRANT SELECT ON public.institution_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.institution_settings TO authenticated;

CREATE POLICY institution_settings_public_read ON public.institution_settings
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY institution_settings_admin_insert ON public.institution_settings
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY institution_settings_admin_update ON public.institution_settings
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY institution_settings_admin_delete ON public.institution_settings
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.hero_config (
  id TEXT PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  badge TEXT NOT NULL,
  headline TEXT NOT NULL,
  subheadline TEXT NOT NULL,
  primary_cta_text TEXT NOT NULL,
  secondary_cta_text TEXT NOT NULL,
  feature1_title TEXT NOT NULL,
  feature1_desc TEXT NOT NULL,
  feature2_title TEXT NOT NULL,
  feature2_desc TEXT NOT NULL,
  feature3_title TEXT NOT NULL,
  feature3_desc TEXT NOT NULL,
  hero_image TEXT,
  hero_image_key TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_hero_config_updated_at
  BEFORE UPDATE ON public.hero_config
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.hero_config ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.hero_config FROM anon;
GRANT SELECT ON public.hero_config TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.hero_config TO authenticated;

CREATE POLICY hero_config_public_read ON public.hero_config
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY hero_config_admin_insert ON public.hero_config
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY hero_config_admin_update ON public.hero_config
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY hero_config_admin_delete ON public.hero_config
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.site_assets (
  asset_key TEXT PRIMARY KEY,
  image_url TEXT NOT NULL,
  storage_key TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_site_assets_updated_at
  BEFORE UPDATE ON public.site_assets
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.site_assets ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.site_assets FROM anon;
GRANT SELECT ON public.site_assets TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_assets TO authenticated;

CREATE POLICY site_assets_public_read ON public.site_assets
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY site_assets_admin_insert ON public.site_assets
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY site_assets_admin_update ON public.site_assets
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY site_assets_admin_delete ON public.site_assets
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.quick_highlights (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_quick_highlights_updated_at
  BEFORE UPDATE ON public.quick_highlights
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.quick_highlights ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.quick_highlights FROM anon;
GRANT SELECT ON public.quick_highlights TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.quick_highlights TO authenticated;

CREATE POLICY quick_highlights_public_read ON public.quick_highlights
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY quick_highlights_admin_insert ON public.quick_highlights
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY quick_highlights_admin_update ON public.quick_highlights
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY quick_highlights_admin_delete ON public.quick_highlights
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.programmes (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Undergraduate', 'Post-Basic', 'Midwifery', 'Advanced Practice', 'Certificate')),
  department TEXT NOT NULL,
  duration TEXT NOT NULL,
  entry_type TEXT NOT NULL,
  qualification TEXT NOT NULL,
  clinical_hours INT NOT NULL DEFAULT 0,
  description TEXT NOT NULL,
  entry_requirements TEXT[] NOT NULL DEFAULT '{}',
  curriculum_overview TEXT[] NOT NULL DEFAULT '{}',
  learning_outcomes TEXT[] NOT NULL DEFAULT '{}',
  career_pathways TEXT[] NOT NULL DEFAULT '{}',
  certification TEXT NOT NULL,
  is_popular BOOLEAN NOT NULL DEFAULT false,
  code TEXT,
  tuition TEXT,
  image_url TEXT,
  image_key TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_programmes_category ON public.programmes(category);

CREATE TRIGGER trg_programmes_updated_at
  BEFORE UPDATE ON public.programmes
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.programmes ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.programmes FROM anon;
GRANT SELECT ON public.programmes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.programmes TO authenticated;

CREATE POLICY programmes_public_read ON public.programmes
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY programmes_admin_insert ON public.programmes
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY programmes_admin_update ON public.programmes
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY programmes_admin_delete ON public.programmes
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.metrics (
  id TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  label TEXT NOT NULL,
  sublabel TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_metrics_updated_at
  BEFORE UPDATE ON public.metrics
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.metrics ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.metrics FROM anon;
GRANT SELECT ON public.metrics TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.metrics TO authenticated;

CREATE POLICY metrics_public_read ON public.metrics
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY metrics_admin_insert ON public.metrics
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY metrics_admin_update ON public.metrics
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY metrics_admin_delete ON public.metrics
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  programme TEXT NOT NULL,
  graduation_year TEXT NOT NULL,
  job_role TEXT NOT NULL,
  facility TEXT NOT NULL,
  quote TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  avatar_key TEXT,
  is_demo_data BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.testimonials FROM anon;
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;

CREATE POLICY testimonials_public_read ON public.testimonials
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY testimonials_admin_insert ON public.testimonials
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY testimonials_admin_update ON public.testimonials
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY testimonials_admin_delete ON public.testimonials
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.news_events (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('news', 'event', 'announcement')),
  title TEXT NOT NULL,
  date_label TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  location TEXT,
  time_label TEXT,
  image_url TEXT NOT NULL,
  image_key TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_news_events_created_at ON public.news_events(created_at DESC);

CREATE TRIGGER trg_news_events_updated_at
  BEFORE UPDATE ON public.news_events
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.news_events ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.news_events FROM anon;
GRANT SELECT ON public.news_events TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.news_events TO authenticated;

CREATE POLICY news_events_public_read ON public.news_events
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY news_events_admin_insert ON public.news_events
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY news_events_admin_update ON public.news_events
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY news_events_admin_delete ON public.news_events
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.gallery_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Campus', 'Skills Laboratory', 'Clinical Training', 'Classrooms', 'Students', 'Facilities')),
  image_url TEXT NOT NULL,
  image_key TEXT,
  caption TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_gallery_items_updated_at
  BEFORE UPDATE ON public.gallery_items
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.gallery_items FROM anon;
GRANT SELECT ON public.gallery_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.gallery_items TO authenticated;

CREATE POLICY gallery_items_public_read ON public.gallery_items
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY gallery_items_admin_insert ON public.gallery_items
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY gallery_items_admin_update ON public.gallery_items
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY gallery_items_admin_delete ON public.gallery_items
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.departments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  hod_name TEXT NOT NULL,
  hod_title TEXT NOT NULL,
  description TEXT NOT NULL,
  programmes_offered TEXT[] NOT NULL DEFAULT '{}',
  laboratories TEXT[] NOT NULL DEFAULT '{}',
  faculty_count INT NOT NULL DEFAULT 0,
  student_count INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_departments_updated_at
  BEFORE UPDATE ON public.departments
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.departments FROM anon;
GRANT SELECT ON public.departments TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.departments TO authenticated;

CREATE POLICY departments_public_read ON public.departments
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY departments_admin_insert ON public.departments
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

CREATE POLICY departments_admin_update ON public.departments
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY departments_admin_delete ON public.departments
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.faculty_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  department TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  specialization TEXT NOT NULL,
  email TEXT NOT NULL,
  office TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  avatar_key TEXT,
  bio TEXT NOT NULL,
  clinical_affiliation TEXT NOT NULL,
  courses_taught TEXT[] NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_faculty_members_updated_at
  BEFORE UPDATE ON public.faculty_members
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.faculty_members ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.faculty_members FROM anon;
GRANT SELECT ON public.faculty_members TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.faculty_members TO authenticated;

CREATE POLICY faculty_members_public_read ON public.faculty_members
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY faculty_members_staff_insert ON public.faculty_members
  FOR INSERT TO authenticated WITH CHECK (public.is_staff_role(ARRAY['admin', 'lecturer']));

CREATE POLICY faculty_members_staff_update ON public.faculty_members
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'lecturer']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'lecturer']));

CREATE POLICY faculty_members_admin_delete ON public.faculty_members
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE TABLE public.library_resources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  category TEXT NOT NULL,
  isbn TEXT NOT NULL,
  shelf_location TEXT NOT NULL,
  total_copies INT NOT NULL DEFAULT 1,
  available_copies INT NOT NULL DEFAULT 1,
  access_type TEXT NOT NULL CHECK (access_type IN ('Physical', 'E-Resource', 'Clinical Database')),
  database_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_library_resources_updated_at
  BEFORE UPDATE ON public.library_resources
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.library_resources ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.library_resources FROM anon;
GRANT SELECT ON public.library_resources TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.library_resources TO authenticated;

CREATE POLICY library_resources_public_read ON public.library_resources
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY library_resources_librarian_insert ON public.library_resources
  FOR INSERT TO authenticated WITH CHECK (public.is_staff_role(ARRAY['admin', 'librarian']));

CREATE POLICY library_resources_librarian_update ON public.library_resources
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'librarian', 'student']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'librarian', 'student']) AND available_copies >= 0 AND available_copies <= total_copies);

CREATE POLICY library_resources_librarian_delete ON public.library_resources
  FOR DELETE TO authenticated USING (public.is_staff_role(ARRAY['admin', 'librarian']));

CREATE TABLE public.alumni_profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  graduation_year TEXT NOT NULL,
  programme_graduated TEXT NOT NULL,
  job_role TEXT NOT NULL,
  employer_hospital TEXT NOT NULL,
  country TEXT NOT NULL,
  licensing_status TEXT NOT NULL,
  verified_transcript BOOLEAN NOT NULL DEFAULT true,
  avatar_url TEXT NOT NULL,
  avatar_key TEXT,
  quote TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_alumni_profiles_updated_at
  BEFORE UPDATE ON public.alumni_profiles
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.alumni_profiles ENABLE ROW LEVEL SECURITY;
REVOKE INSERT, UPDATE, DELETE ON public.alumni_profiles FROM anon;
GRANT SELECT ON public.alumni_profiles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.alumni_profiles TO authenticated;

CREATE POLICY alumni_profiles_public_read ON public.alumni_profiles
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY alumni_profiles_admin_insert ON public.alumni_profiles
  FOR INSERT TO authenticated WITH CHECK (public.is_staff_role(ARRAY['admin', 'alumni']));

CREATE POLICY alumni_profiles_admin_update ON public.alumni_profiles
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY alumni_profiles_admin_delete ON public.alumni_profiles
  FOR DELETE TO authenticated USING (public.is_admin());

-- =========================================================================
-- 3. PUBLIC LEAD CAPTURE TABLES (Public Insert Only; Staff Read/Manage)
-- =========================================================================

CREATE TABLE public.programme_inquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  programme_id TEXT NOT NULL,
  programme_name TEXT NOT NULL,
  entry_type TEXT NOT NULL,
  academic_session TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Scheduled Interview', 'Closed')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_programme_inquiries_status ON public.programme_inquiries(status);
CREATE INDEX idx_programme_inquiries_created_at ON public.programme_inquiries(created_at DESC);

CREATE TRIGGER trg_programme_inquiries_updated_at
  BEFORE UPDATE ON public.programme_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.programme_inquiries ENABLE ROW LEVEL SECURITY;
REVOKE SELECT, UPDATE, DELETE ON public.programme_inquiries FROM anon;
GRANT INSERT ON public.programme_inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.programme_inquiries TO authenticated;

CREATE POLICY programme_inquiries_public_insert ON public.programme_inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'New' AND length(trim(email)) > 3 AND length(trim(full_name)) > 1);

CREATE POLICY programme_inquiries_staff_select ON public.programme_inquiries
  FOR SELECT TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'admissions_officer']));

CREATE POLICY programme_inquiries_staff_update ON public.programme_inquiries
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'admissions_officer']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'admissions_officer']));

CREATE POLICY programme_inquiries_staff_delete ON public.programme_inquiries
  FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE TABLE public.contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  department TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Replied')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_contact_messages_created_at ON public.contact_messages(created_at DESC);

CREATE TRIGGER trg_contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon;
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;

CREATE POLICY contact_messages_public_insert ON public.contact_messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'New' AND length(trim(email)) > 3 AND length(trim(message)) > 1);

CREATE POLICY contact_messages_staff_select ON public.contact_messages
  FOR SELECT TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'admissions_officer']));

CREATE POLICY contact_messages_staff_update ON public.contact_messages
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'admissions_officer']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'admissions_officer']));

CREATE POLICY contact_messages_staff_delete ON public.contact_messages
  FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE TABLE public.newsletter_subscribers (
  email TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
REVOKE SELECT, UPDATE, DELETE ON public.newsletter_subscribers FROM anon;
GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT SELECT, DELETE ON public.newsletter_subscribers TO authenticated;

CREATE POLICY newsletter_subscribers_public_insert ON public.newsletter_subscribers
  FOR INSERT TO anon, authenticated
  WITH CHECK (email LIKE '%@%.%');

CREATE POLICY newsletter_subscribers_admin_select ON public.newsletter_subscribers
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY newsletter_subscribers_admin_delete ON public.newsletter_subscribers
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- =========================================================================
-- 4. ADMISSIONS, CLINICAL & ACADEMIC PORTAL TABLES
-- =========================================================================

CREATE TABLE public.admission_applications (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  applicant_id TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  programme_id TEXT NOT NULL,
  programme_name TEXT NOT NULL,
  entry_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Submitted' CHECK (
    status IN ('Draft', 'Submitted', 'Under Screening', 'Interview Scheduled', 'Offered', 'Accepted', 'Enrolled')
  ),
  submission_date DATE NOT NULL DEFAULT CURRENT_DATE,
  interview_date TEXT,
  admission_remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_admission_applications_user_id ON public.admission_applications(user_id);
CREATE INDEX idx_admission_applications_status ON public.admission_applications(status);

CREATE TRIGGER trg_admission_applications_updated_at
  BEFORE UPDATE ON public.admission_applications
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

CREATE TABLE public.application_education_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id TEXT NOT NULL REFERENCES public.admission_applications(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  institution TEXT NOT NULL,
  qualification TEXT NOT NULL,
  year_completed TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_app_edu_application_id ON public.application_education_history(application_id);
CREATE INDEX idx_app_edu_user_id ON public.application_education_history(user_id);

CREATE TABLE public.application_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id TEXT NOT NULL REFERENCES public.admission_applications(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  doc_type TEXT NOT NULL,
  file_url TEXT,
  file_key TEXT,
  uploaded_at TEXT NOT NULL DEFAULT 'Today',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Verified', 'Pending')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_app_docs_application_id ON public.application_documents(application_id);
CREATE INDEX idx_app_docs_user_id ON public.application_documents(user_id);

ALTER TABLE public.admission_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_education_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_documents ENABLE ROW LEVEL SECURITY;

REVOKE SELECT, UPDATE, DELETE ON public.admission_applications FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.application_education_history FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.application_documents FROM anon;

GRANT INSERT ON public.admission_applications TO anon, authenticated;
GRANT INSERT ON public.application_education_history TO anon, authenticated;
GRANT INSERT ON public.application_documents TO anon, authenticated;

GRANT SELECT, UPDATE, DELETE ON public.admission_applications TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.application_education_history TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.application_documents TO authenticated;

CREATE POLICY admission_applications_insert ON public.admission_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    status IN ('Draft', 'Submitted')
    AND (
      user_id IS NULL
      OR user_id = (SELECT auth.uid())
      OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
    )
  );

CREATE POLICY admission_applications_select ON public.admission_applications
  FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY admission_applications_update ON public.admission_applications
  FOR UPDATE TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY admission_applications_delete ON public.admission_applications
  FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE POLICY app_edu_insert ON public.application_education_history
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    user_id IS NULL
    OR user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY app_edu_select ON public.application_education_history
  FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY app_docs_insert ON public.application_documents
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    user_id IS NULL
    OR user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY app_docs_select ON public.application_documents
  FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE POLICY app_docs_update ON public.application_documents
  FOR UPDATE TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
  );

CREATE TABLE public.clinical_logbook_entries (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  clinical_site TEXT NOT NULL,
  ward_unit TEXT NOT NULL,
  entry_date TEXT NOT NULL,
  hours_spent NUMERIC(5, 2) NOT NULL DEFAULT 0,
  procedure_performed TEXT NOT NULL,
  patient_category TEXT NOT NULL CHECK (patient_category IN ('Adult', 'Pediatric', 'Obstetric', 'Geriatric', 'Trauma')),
  reflections TEXT NOT NULL,
  supervisor_name TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'Pending Review' CHECK (verification_status IN ('Pending Review', 'Verified', 'Needs Revision')),
  instructor_feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_logbook_user_id ON public.clinical_logbook_entries(user_id);
CREATE INDEX idx_logbook_student_id ON public.clinical_logbook_entries(student_id);

CREATE TRIGGER trg_clinical_logbook_entries_updated_at
  BEFORE UPDATE ON public.clinical_logbook_entries
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.clinical_logbook_entries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.clinical_logbook_entries FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.clinical_logbook_entries TO authenticated;

CREATE POLICY logbook_select ON public.clinical_logbook_entries
  FOR SELECT TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'clinical_instructor', 'lecturer', 'examination_officer'])
  );

CREATE POLICY logbook_insert ON public.clinical_logbook_entries
  FOR INSERT TO authenticated
  WITH CHECK (
    (user_id = (SELECT auth.uid()) AND verification_status = 'Pending Review')
    OR public.is_staff_role(ARRAY['admin', 'clinical_instructor'])
  );

CREATE POLICY logbook_update ON public.clinical_logbook_entries
  FOR UPDATE TO authenticated
  USING (
    public.is_staff_role(ARRAY['admin', 'clinical_instructor'])
    OR (user_id = (SELECT auth.uid()) AND verification_status != 'Verified')
  )
  WITH CHECK (
    public.is_staff_role(ARRAY['admin', 'clinical_instructor'])
    OR (user_id = (SELECT auth.uid()) AND verification_status = 'Pending Review')
  );

CREATE POLICY logbook_delete ON public.clinical_logbook_entries
  FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE TABLE public.clinical_competencies (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Fundamentals', 'Pharmacology', 'Aseptic Technique', 'Critical Care', 'Maternal Health')),
  required_count INT NOT NULL DEFAULT 1,
  completed_count INT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Not Started' CHECK (status IN ('Not Started', 'In Progress', 'Competent')),
  verified_date TEXT,
  verified_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_competencies_user_id ON public.clinical_competencies(user_id);

CREATE TRIGGER trg_clinical_competencies_updated_at
  BEFORE UPDATE ON public.clinical_competencies
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.clinical_competencies ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.clinical_competencies FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.clinical_competencies TO authenticated;

CREATE POLICY competencies_select ON public.clinical_competencies
  FOR SELECT TO authenticated
  USING (
    user_id IS NULL
    OR user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'clinical_instructor', 'lecturer', 'student'])
  );

CREATE POLICY competencies_manage ON public.clinical_competencies
  FOR INSERT TO authenticated
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'clinical_instructor']));

CREATE POLICY competencies_update ON public.clinical_competencies
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'clinical_instructor']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'clinical_instructor']));

CREATE TABLE public.exam_records (
  id TEXT PRIMARY KEY,
  student_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  course_code TEXT NOT NULL,
  course_title TEXT NOT NULL,
  continuous_assessment NUMERIC(5, 2) NOT NULL DEFAULT 0,
  exam_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  total_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  grade TEXT NOT NULL CHECK (grade IN ('A', 'B+', 'B', 'C', 'D', 'F')),
  grade_point NUMERIC(3, 2) NOT NULL DEFAULT 0,
  semester TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Moderated', 'Senate Approved')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_exam_records_student_user_id ON public.exam_records(student_user_id);
CREATE INDEX idx_exam_records_student_id ON public.exam_records(student_id);

CREATE TRIGGER trg_exam_records_updated_at
  BEFORE UPDATE ON public.exam_records
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.exam_records ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.exam_records FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exam_records TO authenticated;

CREATE POLICY exam_records_select ON public.exam_records
  FOR SELECT TO authenticated
  USING (
    student_user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'examination_officer', 'lecturer'])
  );

CREATE POLICY exam_records_insert ON public.exam_records
  FOR INSERT TO authenticated
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'examination_officer', 'lecturer']));

CREATE POLICY exam_records_update ON public.exam_records
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'examination_officer', 'lecturer']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'examination_officer', 'lecturer']));

CREATE TABLE public.finance_invoices (
  id TEXT PRIMARY KEY,
  student_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  session TEXT NOT NULL,
  semester TEXT NOT NULL,
  fee_type TEXT NOT NULL CHECK (fee_type IN ('Tuition', 'Clinical Lab Levy', 'Hostel Accommodation', 'Council Exam Fee', 'Matriculation')),
  amount_due NUMERIC(12, 2) NOT NULL DEFAULT 0,
  amount_paid NUMERIC(12, 2) NOT NULL DEFAULT 0,
  due_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Paid', 'Partial', 'Overdue', 'Pending')),
  receipt_number TEXT,
  paid_at TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_finance_invoices_student_user_id ON public.finance_invoices(student_user_id);

CREATE TRIGGER trg_finance_invoices_updated_at
  BEFORE UPDATE ON public.finance_invoices
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.finance_invoices ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.finance_invoices FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.finance_invoices TO authenticated;

CREATE POLICY finance_invoices_select ON public.finance_invoices
  FOR SELECT TO authenticated
  USING (
    student_user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'finance_officer', 'parent'])
  );

CREATE POLICY finance_invoices_insert ON public.finance_invoices
  FOR INSERT TO authenticated
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'finance_officer']));

CREATE POLICY finance_invoices_update ON public.finance_invoices
  FOR UPDATE TO authenticated
  USING (
    student_user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'finance_officer'])
  )
  WITH CHECK (
    student_user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'finance_officer'])
  );

CREATE TABLE public.hostel_allocations (
  id TEXT PRIMARY KEY,
  student_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  student_id TEXT NOT NULL,
  student_name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('Female', 'Male')),
  hall_name TEXT NOT NULL,
  room_number TEXT NOT NULL,
  bed_space TEXT NOT NULL,
  session TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Allocated' CHECK (status IN ('Allocated', 'Checked In', 'Vacated')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_hostel_allocations_student_user_id ON public.hostel_allocations(student_user_id);

CREATE TRIGGER trg_hostel_allocations_updated_at
  BEFORE UPDATE ON public.hostel_allocations
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.hostel_allocations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.hostel_allocations FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hostel_allocations TO authenticated;

CREATE POLICY hostel_allocations_select ON public.hostel_allocations
  FOR SELECT TO authenticated
  USING (
    student_user_id = (SELECT auth.uid())
    OR public.is_staff_role(ARRAY['admin', 'student_affairs'])
  );

CREATE POLICY hostel_allocations_insert ON public.hostel_allocations
  FOR INSERT TO authenticated
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'student_affairs']));

CREATE POLICY hostel_allocations_update ON public.hostel_allocations
  FOR UPDATE TO authenticated
  USING (public.is_staff_role(ARRAY['admin', 'student_affairs']))
  WITH CHECK (public.is_staff_role(ARRAY['admin', 'student_affairs']));
