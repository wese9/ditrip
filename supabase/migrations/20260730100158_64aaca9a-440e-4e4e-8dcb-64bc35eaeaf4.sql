CREATE TABLE public.guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.guides TO anon;
GRANT SELECT, INSERT ON public.guides TO authenticated;
GRANT ALL ON public.guides TO service_role;

ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view guides" ON public.guides FOR SELECT USING (true);
CREATE POLICY "Anyone can add guides" ON public.guides FOR INSERT WITH CHECK (
  length(slug) BETWEEN 1 AND 120 AND length(name) BETWEEN 1 AND 120 AND pg_column_size(data) < 40000
);