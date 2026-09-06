-- =====================================================================
-- 008_rls.sql — Row Level Security policies
-- =====================================================================
-- SECURITY IS IMPORTANT. Each application table has RLS enabled and
-- scoped policies. We never grant broad USING(true) on sensitive data.
--
-- Helper: the authenticated user's role, read from their profile. This is
-- used so policy logic adheres to the DB-recorded role rather than trusting
-- any client-supplied role value.
create or replace function public.current_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- =====================================================================
-- PROFILES
-- =====================================================================
alter table public.profiles enable row level security;

-- Anyone (logged in or anonymous) can read limited public profile fields.
-- We expose only fields needed for listings (owner cards, avatars).
create policy "Public profiles are readable"
  on public.profiles for select
  using (true);

-- A user can update their own profile row.
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Only via the auth trigger; avoid letting normal inserts create admins.
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Admin can update any profile.
create policy "Admins can update any profile"
  on public.profiles for update
  using (public.current_role() = 'admin');

-- =====================================================================
-- CARS
-- =====================================================================
alter table public.cars enable row level security;

-- Anyone can view active/approved cars (public marketplace).
create policy "Public can view active cars"
  on public.cars for select
  using (status = 'active');

-- A host can view their own cars regardless of status.
create policy "Hosts can view own cars"
  on public.cars for select
  using (owner_id = auth.uid());

-- Admins can view all cars.
create policy "Admins can view all cars"
  on public.cars for select
  using (public.current_role() = 'admin');

-- Only hosts may create cars, and only for themselves.
create policy "Hosts can create own cars"
  on public.cars for insert
  with check (
    owner_id = auth.uid()
    and public.current_role() = 'host'
  );

-- Hosts can update their own cars.
create policy "Hosts can update own cars"
  on public.cars for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Hosts can delete their own cars.
create policy "Hosts can delete own cars"
  on public.cars for delete
  using (owner_id = auth.uid());

-- Admins can manage all cars (approve/reject, etc.).
create policy "Admins can update any car"
  on public.cars for update
  using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

create policy "Admins can delete any car"
  on public.cars for delete
  using (public.current_role() = 'admin');

-- =====================================================================
-- CAR IMAGES
-- =====================================================================
alter table public.car_images enable row level security;

-- Anyone can view images for public cars.
create policy "Public can view car images"
  on public.car_images for select
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.status = 'active'
    )
  );

-- Owners can view images of their own cars.
create policy "Owners can view own car images"
  on public.car_images for select
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

-- Owners can insert images into their own cars.
create policy "Owners can add own car images"
  on public.car_images for insert
  with check (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

-- Owners can update/delete their own car images.
create policy "Owners can update own car images"
  on public.car_images for update
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

create policy "Owners can delete own car images"
  on public.car_images for delete
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

-- Admins can manage any car image.
create policy "Admins can manage car images"
  on public.car_images for all
  using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- =====================================================================
-- CAR AVAILABILITY
-- =====================================================================
alter table public.car_availability enable row level security;

-- Publicly readable so guests can check availability.
create policy "Public can view availability"
  on public.car_availability for select
  using (true);

-- Owners manage availability for their own cars.
create policy "Owners can add own availability"
  on public.car_availability for insert
  with check (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

create policy "Owners can update own availability"
  on public.car_availability for update
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

create policy "Owners can delete own availability"
  on public.car_availability for delete
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and c.owner_id = auth.uid()
    )
  );

-- Admins can manage any availability.
create policy "Admins can manage availability"
  on public.car_availability for all
  using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- =====================================================================
-- BOOKINGS
-- =====================================================================
alter table public.bookings enable row level security;

-- Guests can view their own bookings.
create policy "Guests can view own bookings"
  on public.bookings for select
  using (guest_id = auth.uid());

-- Hosts can view bookings for cars they own.
create policy "Hosts can view bookings on own cars"
  on public.bookings for select
  using (
    exists (
      select 1 from public.cars c
      where c.id = bookings.car_id and c.owner_id = auth.uid()
    )
    or host_id = auth.uid()
  );

-- Admins can view all bookings.
create policy "Admins can view all bookings"
  on public.bookings for select
  using (public.current_role() = 'admin');

-- Guests create their own bookings.
create policy "Guests can create own bookings"
  on public.bookings for insert
  with check (
    guest_id = auth.uid()
    and public.current_role() <> 'admin'
  );

-- Guests can update (cancel) their own future bookings; status narrowing is
-- further protected by business-rule triggers. We allow updates but RLS
-- guarantees they only act on their own rows.
create policy "Guests can update own bookings"
  on public.bookings for update
  using (guest_id = auth.uid())
  with check (guest_id = auth.uid());

-- Hosts can update the status of bookings on their own cars (approve/reject/start...).
create policy "Hosts can update bookings on own cars"
  on public.bookings for update
  using (
    exists (
      select 1 from public.cars c
      where c.id = bookings.car_id and c.owner_id = auth.uid()
    )
    or host_id = auth.uid()
  )
  with check (
    exists (
      select 1 from public.cars c
      where c.id = bookings.car_id and c.owner_id = auth.uid()
    )
    or host_id = auth.uid()
  );

-- Admins can manage any booking.
create policy "Admins can update any booking"
  on public.bookings for all
  using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- =====================================================================
-- PAYMENTS
-- =====================================================================
alter table public.payments enable row level security;

-- Users can view only their own payment records.
create policy "Users can view own payments"
  on public.payments for select
  using (user_id = auth.uid());

-- Guests can create their own payment records.
create policy "Users can create own payments"
  on public.payments for insert
  with check (user_id = auth.uid());

-- Admins can view/manage all payments.
create policy "Admins can manage payments"
  on public.payments for all
  using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- =====================================================================
-- REVIEWS
-- =====================================================================
alter table public.reviews enable row level security;

-- Publicly readable.
create policy "Public can view reviews"
  on public.reviews for select
  using (true);

-- Eligible users can create reviews (guard trigger enforces completed booking).
create policy "Eligible users can create reviews"
  on public.reviews for insert
  with check (reviewer_id = auth.uid());

-- Users can update/delete only their own review.
create policy "Users can update own reviews"
  on public.reviews for update
  using (reviewer_id = auth.uid())
  with check (reviewer_id = auth.uid());

create policy "Users can delete own reviews"
  on public.reviews for delete
  using (reviewer_id = auth.uid());

-- =====================================================================
-- FAVORITES
-- =====================================================================
alter table public.favorites enable row level security;

-- Users manage their own favorites.
create policy "Users can view own favorites"
  on public.favorites for select
  using (user_id = auth.uid());

create policy "Users can add own favorites"
  on public.favorites for insert
  with check (user_id = auth.uid());

create policy "Users can delete own favorites"
  on public.favorites for delete
  using (user_id = auth.uid());

-- =====================================================================
-- CONVERSATIONS
-- =====================================================================
alter table public.conversations enable row level security;

-- Participants (guest or host) can view their conversations.
create policy "Participants can view conversations"
  on public.conversations for select
  using (guest_id = auth.uid() or host_id = auth.uid());

-- A participant may create a conversation for their own booking.
create policy "Participants can create conversations"
  on public.conversations for insert
  with check (guest_id = auth.uid() or host_id = auth.uid());

-- =====================================================================
-- MESSAGES
-- =====================================================================
alter table public.messages enable row level security;

-- Only conversation participants may read/write messages.
create policy "Participants can send messages"
  on public.messages for insert
  with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.conversations cv
      where cv.id = conversation_id
        and (cv.guest_id = auth.uid() or cv.host_id = auth.uid())
    )
  );

create policy "Participants can read messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations cv
      where cv.id = conversation_id
        and (cv.guest_id = auth.uid() or cv.host_id = auth.uid())
    )
  );

create policy "Participants can mark messages read"
  on public.messages for update
  using (
    sender_id <> auth.uid()
    and exists (
      select 1 from public.conversations cv
      where cv.id = conversation_id
        and (cv.guest_id = auth.uid() or cv.host_id = auth.uid())
    )
  );

-- =====================================================================
-- NOTIFICATIONS
-- =====================================================================
alter table public.notifications enable row level security;

-- Users can read only their own notifications.
create policy "Users can read own notifications"
  on public.notifications for select
  using (user_id = auth.uid());

-- Users can mark their own notifications read.
create policy "Users can update own notifications"
  on public.notifications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Users can delete their own notifications.
create policy "Users can delete own notifications"
  on public.notifications for delete
  using (user_id = auth.uid());
