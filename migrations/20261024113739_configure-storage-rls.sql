-- Storage RLS policies for 'media' (public assets) and 'documents' (private admissions files)

ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS storage_objects_owner_select ON storage.objects;
DROP POLICY IF EXISTS storage_objects_owner_insert ON storage.objects;
DROP POLICY IF EXISTS storage_objects_owner_update ON storage.objects;
DROP POLICY IF EXISTS storage_objects_owner_delete ON storage.objects;

GRANT USAGE ON SCHEMA storage TO anon, authenticated;
GRANT SELECT ON storage.objects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON storage.objects TO authenticated;

CREATE POLICY storage_media_public_select ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket = 'media');

CREATE POLICY storage_documents_owner_or_staff_select ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket = 'documents'
    AND (
      uploaded_by = (SELECT auth.jwt() ->> 'sub')
      OR public.is_staff_role(ARRAY['admin', 'admissions_officer'])
    )
  );

CREATE POLICY storage_objects_authenticated_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    (bucket = 'media' AND uploaded_by = (SELECT auth.jwt() ->> 'sub') AND public.is_staff_role(ARRAY['admin', 'lecturer', 'librarian', 'admissions_officer']))
    OR (bucket = 'documents' AND uploaded_by = (SELECT auth.jwt() ->> 'sub'))
  );

CREATE POLICY storage_objects_owner_or_admin_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    uploaded_by = (SELECT auth.jwt() ->> 'sub')
    OR public.is_admin()
  )
  WITH CHECK (
    uploaded_by = (SELECT auth.jwt() ->> 'sub')
    OR public.is_admin()
  );

CREATE POLICY storage_objects_owner_or_admin_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    uploaded_by = (SELECT auth.jwt() ->> 'sub')
    OR public.is_admin()
  );
