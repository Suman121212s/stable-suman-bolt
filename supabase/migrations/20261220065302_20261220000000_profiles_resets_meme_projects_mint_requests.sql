/*
# Add user profiles, password reset log, meme projects, and mint requests

1. New Tables
- `profiles` — one row per registered user (full name + email, linked to the auth account).
- `password_reset_requests` — log of every "send me a reset link" request for the ops team.
- `meme_projects` — meme coin launchpad entries. Submitted projects start as `pending`;
  the team approves them in the dashboard, after which they appear publicly.
- `mint_requests` — community claims for the 2,000,000 USDN initial mint reserve,
  filed after sending USDT/USDC to the treasury wallet.

2. Security
- RLS enabled on all four tables.
- `profiles`: signed-in users read/update only their own row.
- `password_reset_requests`: anyone can insert; no public read.
- `meme_projects`: anyone can read APPROVED projects; anyone can submit (forced to `pending`);
  the team edits status via the dashboard.
- `mint_requests`: anyone can submit; no public read.
- Grants match exactly what the app uses.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
CREATE POLICY "Users can read own profile"
ON profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can insert own profile"
ON profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

GRANT SELECT, INSERT, UPDATE ON profiles TO authenticated;

CREATE TABLE IF NOT EXISTS password_reset_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  status text NOT NULL DEFAULT 'sent',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE password_reset_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can log a reset request" ON password_reset_requests;
CREATE POLICY "Anyone can log a reset request"
ON password_reset_requests FOR INSERT
TO anon, authenticated
WITH CHECK (length(email) > 0);

GRANT INSERT ON password_reset_requests TO anon, authenticated;

CREATE TABLE IF NOT EXISTS meme_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  ticker text NOT NULL,
  description text,
  about text,
  image_url text,
  website text,
  twitter text,
  telegram text,
  blockchain text,
  supply text,
  tokenomics text,
  roadmap text,
  future text,
  team_name text,
  team_info text,
  funding_goal_usdn numeric,
  status text NOT NULL DEFAULT 'pending',
  submitted_by_email text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE meme_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view approved projects" ON meme_projects;
CREATE POLICY "Anyone can view approved projects"
ON meme_projects FOR SELECT
TO anon, authenticated
USING (status = 'approved');

DROP POLICY IF EXISTS "Anyone can submit a project" ON meme_projects;
CREATE POLICY "Anyone can submit a project"
ON meme_projects FOR INSERT
TO anon, authenticated
WITH CHECK (status = 'pending' AND length(name) > 0 AND length(ticker) > 0);

GRANT SELECT, INSERT ON meme_projects TO anon, authenticated;

CREATE TABLE IF NOT EXISTS mint_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  wallet_address text NOT NULL,
  stablecoin text NOT NULL DEFAULT 'USDT' CHECK (stablecoin IN ('USDT', 'USDC')),
  amount_usd numeric NOT NULL CHECK (amount_usd > 0),
  tx_hash text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE mint_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a mint request" ON mint_requests;
CREATE POLICY "Anyone can submit a mint request"
ON mint_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(full_name) > 0
  AND length(email) > 0
  AND length(wallet_address) > 0
  AND amount_usd > 0
);

GRANT INSERT ON mint_requests TO anon, authenticated;
