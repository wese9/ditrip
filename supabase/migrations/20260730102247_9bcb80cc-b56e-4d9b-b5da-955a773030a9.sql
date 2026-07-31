DROP POLICY IF EXISTS "Anyone can add guides" ON public.guides;
REVOKE INSERT ON public.guides FROM anon, authenticated;
GRANT SELECT ON public.guides TO anon, authenticated;
GRANT ALL ON public.guides TO service_role;