/*
# Harden contact_submissions RLS policies

## Problem
Three RLS policies on `contact_submissions` use always-true predicates,
which Supabase security scanning flags as bypassing row-level security:
  - `anon_insert_contact_submissions` (INSERT, WITH CHECK (true))
  - `owner_update_contact_submissions` (UPDATE, USING (true) WITH CHECK (true))
  - `owner_delete_contact_submissions` (DELETE, USING (true))

This is a no-auth portfolio: visitors submit the contact form via the anon
key, and the site owner reads/manages messages from the Supabase dashboard.
There is no `user_id` column and no sign-in flow, so ownership predicates
(`auth.uid() = user_id`) cannot be expressed. A literal `true` predicate in
this context therefore adds no real security — it only silences the check.

## Fix
1. INSERT: replace the open `WITH CHECK (true)` with real input validation.
   Anyone may submit a message, but the row must contain a non-empty name,
   a well-formed email, and a non-empty message. This enforces integrity at
   the database boundary instead of trusting the client.
2. UPDATE / DELETE: drop both policies entirely. There is no app-side UI for
   editing or deleting submissions — the owner manages them through the
   Supabase dashboard, which runs as the service role and bypasses RLS.
   Removing the policies closes the open `USING (true)` / `WITH CHECK (true)`
   holes so no role subject to RLS (anon or authenticated) can mutate rows.
3. SELECT: leave the `authenticated`-only read policy unchanged. The anon
   frontend never needs to read submissions, so it stays restricted.

## Security changes
- Replaced `anon_insert_contact_submissions` with a validated INSERT policy.
- Dropped `owner_update_contact_submissions` (no UPDATE policy remains).
- Dropped `owner_delete_contact_submissions` (no DELETE policy remains).
- `owner_select_contact_submissions` (authenticated read) unchanged.

## Important notes
1. After this migration, UPDATE and DELETE via the anon/authenticated roles
   are denied by RLS. The service role (dashboard) is unaffected.
2. The validated INSERT policy duplicates checks the frontend already does,
   which is intentional — the database is the source of truth, and client
   validation can be bypassed.
3. No columns, types, or data are changed. Existing rows are preserved.
*/

-- 1. INSERT: validated, open to anon + authenticated
DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  COALESCE(char_length(btrim(name)), 0) > 0
  AND COALESCE(char_length(btrim(message)), 0) > 0
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
);

-- 2. UPDATE: remove the open policy entirely
DROP POLICY IF EXISTS "owner_update_contact_submissions" ON contact_submissions;

-- 3. DELETE: remove the open policy entirely
DROP POLICY IF EXISTS "owner_delete_contact_submissions" ON contact_submissions;

-- NOTE: owner_select_contact_submissions (authenticated read) is intentionally
-- left in place and unchanged.
