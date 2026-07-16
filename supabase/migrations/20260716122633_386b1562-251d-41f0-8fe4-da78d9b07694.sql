
CREATE TABLE public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.admin_users TO authenticated;
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin(_uid UUID)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = _uid)
$$;

CREATE POLICY "admins read allowlist" ON public.admin_users
  FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

CREATE TABLE public.hero_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  badge_text TEXT NOT NULL DEFAULT '',
  headline TEXT NOT NULL DEFAULT '',
  subheadline TEXT NOT NULL DEFAULT '',
  cta_primary_text TEXT NOT NULL DEFAULT '',
  cta_primary_link TEXT NOT NULL DEFAULT '',
  cta_secondary_text TEXT NOT NULL DEFAULT '',
  cta_secondary_link TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.hero_content TO anon, authenticated;
GRANT ALL ON public.hero_content TO authenticated;
GRANT ALL ON public.hero_content TO service_role;
ALTER TABLE public.hero_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.hero_content FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.hero_content FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_hero_updated BEFORE UPDATE ON public.hero_content
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.stats TO anon, authenticated;
GRANT ALL ON public.stats TO authenticated;
GRANT ALL ON public.stats TO service_role;
ALTER TABLE public.stats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.stats FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.stats FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_stats_updated BEFORE UPDATE ON public.stats
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.plan_builder_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  price_per_reel INTEGER NOT NULL DEFAULT 2999,
  price_per_long_video INTEGER NOT NULL DEFAULT 7999,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.plan_builder_settings TO anon, authenticated;
GRANT ALL ON public.plan_builder_settings TO authenticated;
GRANT ALL ON public.plan_builder_settings TO service_role;
ALTER TABLE public.plan_builder_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.plan_builder_settings FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.plan_builder_settings FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_pbs_updated BEFORE UPDATE ON public.plan_builder_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.free_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  unlock_at_reels INTEGER NOT NULL DEFAULT 0,
  value_price INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.free_services TO anon, authenticated;
GRANT ALL ON public.free_services TO authenticated;
GRANT ALL ON public.free_services TO service_role;
ALTER TABLE public.free_services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.free_services FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.free_services FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_free_updated BEFORE UPDATE ON public.free_services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.premium_addons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.premium_addons TO anon, authenticated;
GRANT ALL ON public.premium_addons TO authenticated;
GRANT ALL ON public.premium_addons TO service_role;
ALTER TABLE public.premium_addons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.premium_addons FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.premium_addons FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_addons_updated BEFORE UPDATE ON public.premium_addons
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.fixed_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL DEFAULT 0,
  badge_text TEXT,
  cta_text TEXT NOT NULL DEFAULT 'Get Started',
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.fixed_plans TO anon, authenticated;
GRANT ALL ON public.fixed_plans TO authenticated;
GRANT ALL ON public.fixed_plans TO service_role;
ALTER TABLE public.fixed_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.fixed_plans FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.fixed_plans FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_fp_updated BEFORE UPDATE ON public.fixed_plans
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.fixed_plan_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES public.fixed_plans(id) ON DELETE CASCADE,
  feature_text TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0
);
GRANT SELECT ON public.fixed_plan_features TO anon, authenticated;
GRANT ALL ON public.fixed_plan_features TO authenticated;
GRANT ALL ON public.fixed_plan_features TO service_role;
ALTER TABLE public.fixed_plan_features ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.fixed_plan_features FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.fixed_plan_features FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

CREATE TABLE public.portfolio_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Builder',
  video_type_label TEXT NOT NULL DEFAULT 'Cinematic Reel',
  video_url TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT NOT NULL DEFAULT '',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.portfolio_videos TO anon, authenticated;
GRANT ALL ON public.portfolio_videos TO authenticated;
GRANT ALL ON public.portfolio_videos TO service_role;
ALTER TABLE public.portfolio_videos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.portfolio_videos FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.portfolio_videos FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_port_updated BEFORE UPDATE ON public.portfolio_videos
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.why_us_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.why_us_features TO anon, authenticated;
GRANT ALL ON public.why_us_features TO authenticated;
GRANT ALL ON public.why_us_features TO service_role;
ALTER TABLE public.why_us_features ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.why_us_features FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.why_us_features FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_why_updated BEFORE UPDATE ON public.why_us_features
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  footer_tagline TEXT NOT NULL DEFAULT '',
  copyright_text TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT ALL ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "admin write" ON public.site_settings FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER trg_ss_updated BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Storage policies (bucket already created)
CREATE POLICY "media public read" ON storage.objects FOR SELECT
  USING (bucket_id = 'media');
CREATE POLICY "media admin insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.is_admin(auth.uid()));
CREATE POLICY "media admin update" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin(auth.uid()));
CREATE POLICY "media admin delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin(auth.uid()));

-- SEED DATA
INSERT INTO public.hero_content (badge_text, headline, subheadline, cta_primary_text, cta_primary_link, cta_secondary_text, cta_secondary_link) VALUES
('India''s Growing Real Estate Brands', 'Beat Your Competitor. Reels That Sell Properties Faster.',
 'Full-service reels from just ₹2,999 — we shoot, edit, post & market so you close more deals in India.',
 'Build Custom Plan', '#builder', 'View Fixed Plans', '#plans');

INSERT INTO public.stats (label, value, display_order) VALUES
('Projects Delivered', '50+', 1),
('Content Views', '10M+', 2),
('Real Estate Brands', '20+', 3);

INSERT INTO public.plan_builder_settings (price_per_reel, price_per_long_video) VALUES (2999, 7999);

INSERT INTO public.free_services (icon, title, description, unlock_at_reels, value_price, display_order) VALUES
('💬','30-Min Strategy Consultation','Free discovery & growth roadmap call',2,1500,1),
('🔍','Brand Audit','Full audit of your current real estate brand',4,2500,2),
('🧠','Content Strategy Session','Personalized content plan for your market',6,3000,3),
('📱','Social Media Profile Review','Optimization tips across all platforms',8,2000,4),
('🌐','Website Consultation','Landing page & conversion review',10,3500,5),
('📋','Custom Project Quotation','Detailed, tailored quote for your brand',12,1500,6),
('🎯','Hashtag & Keyword Pack','Local real estate market research',14,2500,7),
('📊','Monthly Performance Report','Reach, views & engagement breakdown',16,3000,8),
('🚀','Priority Editing & Support','Dedicated account manager & fast turnaround',18,5000,9);

INSERT INTO public.premium_addons (icon, title, description, price, display_order) VALUES
('🚁','Drone Shoot','Aerial property coverage',8000,1),
('🎬','Cinematic Brand Film','5–10 min luxury brand film',24999,2),
('🏠','Property Walkthrough','3–5 min cinematic walkthrough',12999,3),
('🌐','Website Landing Page','High-conversion property site',15000,4),
('🎨','Brand Identity Kit','Logo, colors & brand guidelines',12000,5);

WITH s AS (
  INSERT INTO public.fixed_plans (plan_name, tagline, price, badge_text, cta_text, display_order) VALUES
  ('Starter','For new real estate brands',24999,NULL,'Get Started',1) RETURNING id
) INSERT INTO public.fixed_plan_features (plan_id, feature_text, display_order)
SELECT id, f.t, f.o FROM s, (VALUES
  ('8 Reels / month — shot & edited',1),
  ('2 Long Videos / month',2),
  ('Property shoot & photography',3),
  ('Basic color grading',4),
  ('Social media content pack',5),
  ('7-day delivery',6)
) AS f(t,o);

WITH s AS (
  INSERT INTO public.fixed_plans (plan_name, tagline, price, badge_text, cta_text, display_order) VALUES
  ('Business','For growing builders & brokers',49999,'Most Popular','Get Started',2) RETURNING id
) INSERT INTO public.fixed_plan_features (plan_id, feature_text, display_order)
SELECT id, f.t, f.o FROM s, (VALUES
  ('16 Reels / month — shot & edited',1),
  ('4 Long Videos / month',2),
  ('Drone shoot included',3),
  ('Premium editing & color grading',4),
  ('Complete social media management',5),
  ('Branding-focused content strategy',6),
  ('Bi-weekly performance reports',7)
) AS f(t,o);

WITH s AS (
  INSERT INTO public.fixed_plans (plan_name, tagline, price, badge_text, cta_text, display_order) VALUES
  ('Enterprise','For builders dominating a market',99999,'Best Value','Get Started',3) RETURNING id
) INSERT INTO public.fixed_plan_features (plan_id, feature_text, display_order)
SELECT id, f.t, f.o FROM s, (VALUES
  ('30 Reels / month — shot & edited',1),
  ('8 Long Videos / month',2),
  ('Full-service production team',3),
  ('Website landing page',4),
  ('Brand identity & guidelines',5),
  ('Performance marketing & ads mgmt',6),
  ('Priority editing & dedicated strategist',7)
) AS f(t,o);

INSERT INTO public.why_us_features (icon, title, description, display_order) VALUES
('🏆','Premium Quality','High-end cinematic real estate content that positions your brand as a market leader.',1),
('🎬','Expert Team','Skilled media professionals — shoot, edit, branding & marketing under one roof.',2),
('⚡','Fast Delivery','24–48 hr turnaround on reels. Stay ahead of every competitor in your market.',3),
('🇮🇳','Pan India Service','Available across India — we travel to your project wherever it is.',4),
('🎯','Custom Strategy','Marketing tailored to your brand, market & inventory — never templated.',5),
('📈','Results Driven','Focused on qualified leads and long-term brand growth, not vanity metrics.',6);

INSERT INTO public.site_settings (phone, email, footer_tagline, copyright_text) VALUES
('+91 77050 90700','growpioofficial@gmail.com','Growing Real Estate Brands across India.','© 2026 Growpio. All rights reserved.');
