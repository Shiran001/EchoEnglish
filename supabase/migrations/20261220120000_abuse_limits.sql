-- Limits against abuse (Dec 2026 security review).
-- 1) One account's cloud backup may not grow without bound (real backups are tens of KB).
--    NOT VALID: checks every new write, leaves existing rows alone.
alter table public.progress drop constraint if exists progress_data_size;
alter table public.progress add constraint progress_data_size
  check (octet_length(data::text) <= 1000000) not valid;

-- 2) The reminders table may not be flooded with fake phones.
create or replace function public.reminder_subs_cap() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.reminder_subs) >= 5000 then
    raise exception 'reminder_subs is full';
  end if;
  return new;
end $$;
revoke all on function public.reminder_subs_cap() from public, anon, authenticated;
drop trigger if exists reminder_subs_cap on public.reminder_subs;
create trigger reminder_subs_cap before insert on public.reminder_subs
  for each row execute function public.reminder_subs_cap();

-- 3) At most 12 learner profiles per account backup (phones allow 8 each).
alter table public.progress drop constraint if exists progress_profiles_max;
alter table public.progress add constraint progress_profiles_max
  check (jsonb_typeof(data->'profiles') is distinct from 'array' or jsonb_array_length(data->'profiles') <= 12) not valid;
