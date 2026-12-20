-- Hardening after the Dec 20 2026 security review.

-- 1) The app only needs select/insert/update/delete on progress.
revoke truncate, references, trigger on public.progress from authenticated;
revoke all on public.progress from anon;

-- New tables are not exposed to the API roles by default; every table grants what it needs explicitly.
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;

-- 2) Check the size/profile limits against rows written before they existed.
--    If an old row breaks a limit, the constraint stays NOT VALID (new writes are still checked)
--    and nothing is lost.
do $$
begin
  begin
    alter table public.progress validate constraint progress_data_size;
  exception when check_violation then raise notice 'progress_data_size: old rows over the limit, left NOT VALID';
  end;
  begin
    alter table public.progress validate constraint progress_profiles_max;
  exception when check_violation then raise notice 'progress_profiles_max: old rows over the limit, left NOT VALID';
  end;
end $$;

-- 3) Test reminders: at most one per minute per phone.
alter table public.reminder_subs add column if not exists last_test timestamptz;

-- 4) The hourly job sends a secret header. The secret lives in Vault as "echo_cron_secret";
--    the function checks it once the same value is set as the CRON_SECRET function secret.
select cron.unschedule(jobid) from cron.job where jobname = 'echo-send-reminders';
select cron.schedule(
  'echo-send-reminders',
  '0 * * * *',
  $$
  select net.http_post(
    url := 'https://yywexcsqvcsniopkpfgw.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-key', coalesce((select decrypted_secret from vault.decrypted_secrets where name = 'echo_cron_secret'), '')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
  $$
);
