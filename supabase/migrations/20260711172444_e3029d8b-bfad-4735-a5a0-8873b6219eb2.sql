
ALTER TABLE public.leads
  ADD CONSTRAINT leads_name_len CHECK (char_length(name) BETWEEN 1 AND 120),
  ADD CONSTRAINT leads_phone_len CHECK (char_length(phone) BETWEEN 4 AND 30),
  ADD CONSTRAINT leads_email_len CHECK (email IS NULL OR char_length(email) <= 255),
  ADD CONSTRAINT leads_summary_len CHECK (plan_summary IS NULL OR char_length(plan_summary) <= 4000),
  ADD CONSTRAINT leads_reels_range CHECK (reels BETWEEN 0 AND 1000),
  ADD CONSTRAINT leads_long_range CHECK (long_videos BETWEEN 0 AND 1000);
