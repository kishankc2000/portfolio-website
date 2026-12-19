CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (
    char_length(email) BETWEEN 3 AND 254
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  subject text CHECK (subject IS NULL OR char_length(subject) <= 200),
  message text NOT NULL CHECK (
    char_length(btrim(message)) BETWEEN 1 AND 5000
  ),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.contact_messages FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT (name, email, subject, message)
  ON TABLE public.contact_messages TO anon;

DROP POLICY IF EXISTS "Allow anonymous contact submissions"
  ON public.contact_messages;

CREATE POLICY "Allow anonymous contact submissions"
  ON public.contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);
