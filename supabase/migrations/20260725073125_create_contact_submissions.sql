/*
# Create contact_submissions table (single-tenant, no auth)

1. Purpose
   Stores messages submitted through the portfolio's contact form.
   This is a no-auth, single-tenant portfolio site: visitors are not signed in,
   so submissions are written by the anon-key frontend and read by the site owner.

2. New Tables
   - `contact_submissions`
     - `id`          (uuid, primary key, defaults to gen_random_uuid())
     - `name`        (text, not null) — sender's name
     - `email`       (text, not null) — sender's email, used to reply
     - `subject`     (text, nullable) — optional subject line
     - `message`     (text, not null) — the body of the message
     - `created_at`  (timestamptz, defaults to now()) — when the message was received
     - `is_read`     (boolean, defaults to false) — tracks whether the owner has seen it

3. Security
   - Enable RLS on `contact_submissions`.
   - INSERT: allow anon + authenticated so visitors can submit the contact form
     without signing in. WITH CHECK (true) is acceptable here because the table is
     an open inbox by design — any visitor may leave a message.
   - SELECT / UPDATE / DELETE: restricted to `authenticated` only (the site owner
     reviewing/managing messages). The anon frontend never needs to read, modify,
     or delete submissions — it only writes them.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  is_read boolean NOT NULL DEFAULT false
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone (including anon visitors) can submit a contact message.
DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only authenticated users (the owner) can read, update, or delete submissions.
DROP POLICY IF EXISTS "owner_select_contact_submissions" ON contact_submissions;
CREATE POLICY "owner_select_contact_submissions"
ON contact_submissions FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "owner_update_contact_submissions" ON contact_submissions;
CREATE POLICY "owner_update_contact_submissions"
ON contact_submissions FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "owner_delete_contact_submissions" ON contact_submissions;
CREATE POLICY "owner_delete_contact_submissions"
ON contact_submissions FOR DELETE
TO authenticated
USING (true);

-- Index for sorting the owner's inbox by recency.
CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx
ON contact_submissions (created_at DESC);
