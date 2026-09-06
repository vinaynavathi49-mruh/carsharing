-- =====================================================================
-- 004_reviews.sql — reviews + favorites tables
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
