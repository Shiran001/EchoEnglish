-- The reminder functions use the service role. New tables are not always
-- granted to the API roles automatically, so grant the service role
-- explicitly. anon and authenticated still get no access.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.reminder_subs to service_role;
