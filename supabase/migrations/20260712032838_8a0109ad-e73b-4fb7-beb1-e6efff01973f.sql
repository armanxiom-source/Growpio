DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;

CREATE POLICY "Anyone can submit a lead"
ON public.leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(btrim(phone)) BETWEEN 6 AND 32
  AND (email IS NULL OR char_length(email) <= 254)
  AND reels BETWEEN 0 AND 1000
  AND long_videos BETWEEN 0 AND 1000
  AND total_amount BETWEEN 0 AND 100000000
  AND jsonb_typeof(addons) = 'array'
  AND jsonb_array_length(addons) <= 50
  AND (plan_summary IS NULL OR char_length(plan_summary) <= 2000)
  AND (source IS NULL OR char_length(source) <= 64)
);