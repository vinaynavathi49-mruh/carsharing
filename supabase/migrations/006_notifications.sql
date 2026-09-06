-- =====================================================================
-- 006_notifications.sql — notifications table (Realtime-enabled)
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
