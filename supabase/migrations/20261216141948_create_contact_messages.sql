/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's full name
  - `email` (text, not null) — sender's reply-to email
  - `organization` (text, nullable) — company or fund name, optional
  - `interest` (text, not null, default 'exchange') — topic chosen in the form
  - `message` (text, not null) — the enquiry body
  - `status` (text, not null, default 'new') — workflow status for the team
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` (visitors submit the contact form without signing in).
- Grant SELECT, UPDATE, DELETE to `authenticated` only, scoped to no rows by default — the
  table intentionally holds private enquiries, so anonymous visitors can write but never read.
- No public read access: the INSERT policy allows submissions, SELECT is denied to anon.

3. Notes
- The contact form is public (no sign-in required), so the insert policy targets
  `anon` and `authenticated` with a column-level check on the writable fields.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  organization text,
  interest text NOT NULL DEFAULT 'exchange',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, organization, interest, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) > 0
  AND length(email) > 0
  AND length(message) > 0
);
