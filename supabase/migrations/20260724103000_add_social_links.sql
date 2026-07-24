CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL DEFAULT '',
  label TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '',
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.social_links TO anon, authenticated;
GRANT ALL ON public.social_links TO authenticated;
GRANT ALL ON public.social_links TO service_role;

ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read" ON public.social_links;
CREATE POLICY "public read" ON public.social_links FOR SELECT USING (true);

DROP POLICY IF EXISTS "admin write" ON public.social_links;
CREATE POLICY "admin write" ON public.social_links FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

DROP TRIGGER IF EXISTS trg_social_links_updated ON public.social_links;
CREATE TRIGGER trg_social_links_updated BEFORE UPDATE ON public.social_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.social_links (platform, label, url, icon, is_enabled, display_order)
SELECT 'instagram', 'Instagram', 'https://www.instagram.com/growpioofficial', 'Instagram', true, 1
WHERE NOT EXISTS (SELECT 1 FROM public.social_links WHERE lower(platform) = 'instagram');

INSERT INTO public.social_links (platform, label, url, icon, is_enabled, display_order)
SELECT 'youtube', 'YouTube', 'https://youtube.com/', 'YouTube', true, 2
WHERE NOT EXISTS (SELECT 1 FROM public.social_links WHERE lower(platform) = 'youtube');
