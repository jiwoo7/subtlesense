DROP POLICY IF EXISTS "Anyone can join waitlist" ON public.waitlist_signups;
REVOKE INSERT ON TABLE public.waitlist_signups FROM anon, authenticated;