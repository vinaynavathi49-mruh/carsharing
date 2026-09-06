-- =====================================================================
-- 007_storage.sql — Supabase Storage buckets + policies
-- =====================================================================

-- Storage buckets for car images and user avatars.
-- Requires the storage schema (available on all Supabase projects).
insert into storage.buckets (id, name, public)
values ('car-images', 'car-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- ---- car-images policies ----
-- Public read for images.
create policy "Public read car images"
  on storage.objects for select
  using (bucket_id = 'car-images');

-- Only hosts (via their owner role) may upload to car-images.
create policy "Hosts can upload car images"
  on storage.objects for insert
  with check (
    bucket_id = 'car-images'
    and public.current_role() = 'host'
  );

-- Owners can update/delete their own uploads.
create policy "Owners can update own car images"
  on storage.objects for update
  using (
    bucket_id = 'car-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Owners can delete own car images"
  on storage.objects for delete
  using (
    bucket_id = 'car-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ---- avatars policies ----
-- Public read for avatars.
create policy "Public read avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

-- Authenticated users can upload their own avatar.
create policy "Users can upload own avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can update own avatar"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete own avatar"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
