-- Keep a short log of each hourly run, so the app can show when the
-- server last checked and what it sent.
create table if not exists public.reminder_runs (
  id        bigserial primary key,
  ran_at    timestamptz not null default now(),
  checked   int not null default 0,
  due       int not null default 0,
  sent      int not null default 0,
  removed   int not null default 0,
  errors    text
);
alter table public.reminder_runs enable row level security;
revoke all on public.reminder_runs from anon, authenticated;
grant select, insert, delete on table public.reminder_runs to service_role;
grant usage, select on sequence public.reminder_runs_id_seq to service_role;

-- Give the hourly call 30 seconds instead of pg_net's default 5, so a slow
-- start of the function is not cut off before the reminders go out.
select cron.unschedule(jobid) from cron.job where jobname = 'echo-send-reminders';
select cron.schedule(
  'echo-send-reminders',
  '0 * * * *',
  $$
  select net.http_post(
    url := 'https://yywexcsqvcsniopkpfgw.supabase.co/functions/v1/send-reminders',
    headers := '{"Content-Type": "application/json"}'::jsonb,
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
  $$
);
