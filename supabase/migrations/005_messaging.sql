-- =====================================================================
-- 005_messaging.sql — conversations + messages (Realtime-enabled)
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
