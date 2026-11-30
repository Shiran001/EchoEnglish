-- Daily reminders for Echo English (one row per phone).
-- Each row is one phone that turned reminders on. No user accounts:
-- a phone is identified by its push subscription.

create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

create table if not exists public.reminder_subs (
  id          uuid primary key default gen_random_uuid(),
  endpoint    text not null unique,
  p256dh      text not null,
  auth        text not null,
  hour        smallint not null default 17 check (hour between 0 and 23),
  tz          text not null default 'Asia/Jerusalem',
  names       text,
  last_study  date,
  last_sent   date,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Only the Edge Functions (service role) may read or write this table.
alter table public.reminder_subs enable row level security;
revoke all on public.reminder_subs from anon, authenticated;

-- Every hour, on the hour, ask the send-reminders function to notify
-- everyone whose chosen hour it is and who has not studied today.
-- The function is safe to call repeatedly: it sends at most one reminder
-- per phone per day.
select cron.unschedule(jobid) from cron.job where jobname = 'echo-send-reminders';
select cron.schedule(
  'echo-send-reminders',
  '0 * * * *',
  $$
  select net.http_post(
    url := 'https://yywexcsqvcsniopkpfgw.supabase.co/functions/v1/send-reminders',
    headers := '{"Content-Type": "application/json"}'::jsonb,
    body := '{}'::jsonb
  );
  $$
);
