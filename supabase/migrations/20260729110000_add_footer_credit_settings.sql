ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS credit_text TEXT NOT NULL DEFAULT 'Made by Editor Nishant',
  ADD COLUMN IF NOT EXISTS credit_whatsapp TEXT NOT NULL DEFAULT '+91 9277072409';

UPDATE public.site_settings
SET
  credit_text = COALESCE(NULLIF(credit_text, ''), 'Made by Editor Nishant'),
  credit_whatsapp = COALESCE(NULLIF(credit_whatsapp, ''), '+91 9277072409');
