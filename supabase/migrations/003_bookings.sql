-- =====================================================================
-- 003_bookings.sql — bookings + payments + business validation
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
