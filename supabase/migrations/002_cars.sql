-- =====================================================================
-- 002_cars.sql — cars, car_images, car_availability tables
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
