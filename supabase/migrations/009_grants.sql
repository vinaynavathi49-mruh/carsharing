-- =====================================================================
-- 009_grants.sql — table privileges for anon + authenticated roles
-- =====================================================================
-- WHY THIS EXISTS
-- The earlier migrations created the tables with raw SQL, so the automatic
-- grants that Supabase normally applies when you create a table through the
-- Dashboard / CLI were NEVER issued. That is why listing vehicles fails with:
--
--     permission denied for table cars
--
-- This is a TABLE-LEVEL privilege error (not a Row Level Security error).
-- RLS policies (see 008_rls.sql) decide WHICH ROWS each role may touch, but a
-- role with no GRANT on the table cannot touch anything at all — no matter
-- what the policies say.
--
-- Fix: grant the usual PostgREST privileges to the two roles used by the
-- frontend (anon = public/unauthenticated, authenticated = logged-in users).
-- Row Level Security REMAINS ENABLED and continues to enforce the row-level
-- rules (public-only-active, hosts-manage-own, etc.). We do NOT use or grant
-- the service_role key here.
--
-- NOTE: all primary keys are UUIDs (gen_random_uuid()), so there are no
-- integer sequences to grant on.
-- =====================================================================

-- Allow the roles to use objects in the public schema.
grant usage on schema public to anon, authenticated;

-- =====================================================================
-- CARS (the table in the reported error)
-- Public + authenticated users can read active cars; hosts manage their own.
-- Row filtering is enforced by existing RLS policies from 008_rls.sql.
-- =====================================================================
grant select, insert, update, delete on public.cars to anon, authenticated;

-- =====================================================================
-- Tables joined by the vehicle LISTING query (carService.getCars):
--   owner_profile -> profiles
--   images        -> car_images
-- PostgREST must be able to SELECT across these to build the response.
-- =====================================================================
grant select on public.profiles to anon, authenticated;
grant select, insert, update, delete on public.car_images to anon, authenticated;

-- =====================================================================
-- Remaining application tables (grants match Supabase defaults so the rest
-- of the app does not hit the same "permission denied" error later).
-- Row-level rules are still enforced via RLS policies from 008_rls.sql.
-- =====================================================================
grant select, insert, update, delete on public.car_availability to anon, authenticated;
grant select, insert, update, delete on public.bookings to anon, authenticated;
grant select, insert, update, delete on public.payments to anon, authenticated;
grant select, insert, update, delete on public.reviews to anon, authenticated;
grant select, insert, update, delete on public.favorites to anon, authenticated;
grant select, insert, update, delete on public.conversations to anon, authenticated;
grant select, insert, update, delete on public.messages to anon, authenticated;
grant select, insert, update, delete on public.notifications to anon, authenticated;
