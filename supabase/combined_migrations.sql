-- =====================================================================
-- COMBINED MIGRATION SCRIPT — DriveShare (Supabase)
-- Generated from the existing migrations in dependency order:
--   001_profiles -> 002_cars -> 003_bookings -> 004_reviews
--   -> 005_messaging -> 006_notifications -> 007_storage -> 008_rls
--
-- SAFETY STEP: The connected project already has an EMPTY, incompatible
-- profiles table (it lacks the id column that DriveShare expects,
-- where profiles.id = auth.users.id). We drop it here so the canonical
-- schema from 001_profiles.sql is recreated cleanly. This is safe because
-- the table is empty and no other migration tables exist yet (verified:
-- cars, car_images, car_availability, bookings, payments, reviews,
-- favorites, conversations, messages, notifications are all absent).
-- =====================================================================

drop table if exists public.profiles cascade;

-- The profiles auto-create trigger target is dropped with the table.
-- 001_profiles.sql below recreates the table and reintroduces the trigger.


-- ================ SOURCE: 001_profiles.sql ================


-- =====================================================================
-- 001_profiles.sql â€” profiles table
-- =====================================================================

-- The profiles table mirrors a Supabase Auth user. The id is the same
-- UUID as auth.users.id. Password hashing is handled by Supabase Auth;
-- we never store passwords here.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  role text not null default 'guest' check (role in ('guest', 'host', 'admin')),
  city text,
  bio text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Trigger to auto-update the updated_at column.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Indexes used for lookups / filtering.
create index if not exists idx_profiles_role on public.profiles (role);
create index if not exists idx_profiles_city on public.profiles (city);

-- Trigger to create a profile row automatically when a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'role', 'guest')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();





-- ================ SOURCE: 002_cars.sql ================


-- =====================================================================
-- 002_cars.sql â€” cars, car_images, car_availability tables
-- =====================================================================

-- Cars
create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  brand text not null,
  model text not null,
  year integer,
  category text,
  description text,
  tagline text,
  price_per_day numeric not null check (price_per_day >= 0),
  security_deposit numeric not null default 0 check (security_deposit >= 0),
  location text,
  address text,
  latitude numeric,
  longitude numeric,
  fuel_type text,
  transmission text,
  seats integer,
  mileage text,
  horsepower text,
  top_speed text,
  acceleration text,
  doors integer,
  color text,
  features jsonb default '[]'::jsonb,
  guidelines text,
  status text not null default 'pending'
    check (status in ('draft', 'pending', 'active', 'paused', 'rejected')),
  is_verified boolean not null default false,
  is_superhost boolean not null default false,
  instant_book boolean not null default true,
  featured boolean not null default false,
  rating numeric not null default 5.0 check (rating >= 0 and rating <= 5),
  review_count integer not null default 0,
  trip_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_cars_updated_at on public.cars;
create trigger trg_cars_updated_at
  before update on public.cars
  for each row execute function public.set_updated_at();

create index if not exists idx_cars_owner on public.cars (owner_id);
create index if not exists idx_cars_status on public.cars (status);
create index if not exists idx_cars_location on public.cars (location);
create index if not exists idx_cars_category on public.cars (category);
create index if not exists idx_cars_price on public.cars (price_per_day);
create index if not exists idx_cars_rating on public.cars (rating);

-- Car images (one-to-many)
create table if not exists public.car_images (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id) on delete cascade,
  image_url text not null,
  is_primary boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_car_images_car on public.car_images (car_id);

-- Car availability (date ranges; used to compute overlap for bookings)
create table if not exists public.car_availability (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  constraint chk_availability_dates check (end_date >= start_date)
);

create index if not exists idx_car_availability_car on public.car_availability (car_id);
create index if not exists idx_car_availability_dates on public.car_availability (start_date, end_date);





-- ================ SOURCE: 003_bookings.sql ================


-- =====================================================================
-- 003_bookings.sql â€” bookings + payments + business validation
-- =====================================================================

-- Bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id),
  guest_id uuid not null references public.profiles(id),
  host_id uuid not null references public.profiles(id),
  start_date date not null,
  end_date date not null,
  pickup_location text,
  return_location text,
  number_of_days integer,
  daily_rate numeric not null default 0 check (daily_rate >= 0),
  subtotal numeric not null default 0 check (subtotal >= 0),
  service_fee numeric not null default 0 check (service_fee >= 0),
  insurance_fee numeric not null default 0 check (insurance_fee >= 0),
  tax_amount numeric not null default 0 check (tax_amount >= 0),
  total_amount numeric not null default 0 check (total_amount >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'active', 'completed', 'cancelled', 'rejected')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chk_booking_date_range check (end_date > start_date),
  constraint chk_booking_days_positive check (number_of_days > 0)
);

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

create index if not exists idx_bookings_car on public.bookings (car_id);
create index if not exists idx_bookings_guest on public.bookings (guest_id);
create index if not exists idx_bookings_host on public.bookings (host_id);
create index if not exists idx_bookings_status on public.bookings (status);
create index if not exists idx_bookings_dates on public.bookings (start_date, end_date);

-- Guard: a guest must not book their own car.
create or replace function public.booking_guest_not_owner()
returns trigger
language plpgsql
as $$
declare
  v_owner uuid;
begin
  select owner_id into v_owner from public.cars where id = new.car_id;
  if v_owner = new.guest_id then
    raise exception 'Cannot book your own car';
  end if;
  new.host_id := v_owner;
  return new;
end;
$$;

drop trigger if exists trg_booking_guest_not_owner on public.bookings;
create trigger trg_booking_guest_not_owner
  before insert or update of car_id, guest_id on public.bookings
  for each row execute function public.booking_guest_not_owner();

-- Guard: prevent overlapping confirmed/active bookings for the same car.
create or replace function public.prevent_overlapping_booking()
returns trigger
language plpgsql
as $$
begin
  if new.status in ('confirmed', 'active') then
    if exists (
      select 1
      from public.bookings b
      where b.car_id = new.car_id
        and b.id <> new.id
        and b.status in ('confirmed', 'active')
        and b.start_date < new.end_date
        and new.start_date < b.end_date
    ) then
      raise exception 'Selected dates overlap with an existing confirmed booking for this car';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_overlapping_booking on public.bookings;
create trigger trg_prevent_overlapping_booking
  before insert or update on public.bookings
  for each row execute function public.prevent_overlapping_booking();

-- Payments (Razorpay will be integrated later; no card/PIN data ever stored here)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id),
  user_id uuid not null references public.profiles(id),
  amount numeric not null check (amount >= 0),
  currency text not null default 'INR',
  provider text,
  transaction_id text,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed', 'refunded')),
  created_at timestamptz not null default now()
);

create index if not exists idx_payments_booking on public.payments (booking_id);
create index if not exists idx_payments_user on public.payments (user_id);





-- ================ SOURCE: 004_reviews.sql ================


-- =====================================================================
-- 004_reviews.sql â€” reviews + favorites tables
-- =====================================================================

-- Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id),
  car_id uuid not null references public.cars(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  -- A reviewer may only review a given booking once.
  constraint uq_review_booking_reviewer unique (booking_id, reviewer_id)
);

create index if not exists idx_reviews_car on public.reviews (car_id);
create index if not exists idx_reviews_reviewer on public.reviews (reviewer_id);

-- Guard: only a guest who COMPLETED the booking may create a review.
create or replace function public.review_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (
    select 1 from public.bookings b
    where b.id = new.booking_id
      and b.guest_id = new.reviewer_id
      and b.status = 'completed'
  ) then
    raise exception 'Only a guest who has completed this booking may review it';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_review_guard on public.reviews;
create trigger trg_review_guard
  before insert or update on public.reviews
  for each row execute function public.review_guard();

-- Favorites (prevent duplicates via unique constraint)
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  car_id uuid not null references public.cars(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint uq_favorites unique (user_id, car_id)
);

create index if not exists idx_favorites_user on public.favorites (user_id);





-- ================ SOURCE: 005_messaging.sql ================


-- =====================================================================
-- 005_messaging.sql â€” conversations + messages (Realtime-enabled)
-- =====================================================================

-- Conversations (one per booking, linking a guest and a host)
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings(id),
  guest_id uuid not null references public.profiles(id),
  host_id uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  -- a booking should only ever have one conversation
  constraint uq_conversation_booking unique (booking_id)
);

create index if not exists idx_conversations_guest on public.conversations (guest_id);
create index if not exists idx_conversations_host on public.conversations (host_id);

-- Messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id),
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conversation on public.messages (conversation_id, created_at);

-- Realtime: broadcast new messages to conversation participants.
alter publication supabase_realtime add table public.messages;





-- ================ SOURCE: 006_notifications.sql ================


-- =====================================================================
-- 006_notifications.sql â€” notifications table (Realtime-enabled)
-- =====================================================================

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text,
  title text not null,
  message text,
  related_booking_id uuid,
  related_car_id uuid,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user on public.notifications (user_id, created_at);

-- Realtime: broadcast new notifications to recipients.
alter publication supabase_realtime add table public.notifications;





-- ================ SOURCE: 007_storage.sql ================


-- =====================================================================
-- 007_storage.sql â€” Supabase Storage buckets + policies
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





-- ================ SOURCE: 008_rls.sql ================


-- =====================================================================
-- 008_rls.sql â€” Row Level Security policies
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




