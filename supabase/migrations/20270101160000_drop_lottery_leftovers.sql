-- Empty tables from an unrelated lottery project that shared this database. Nothing in EzMath uses them.
-- No CASCADE: this fails rather than removing anything that turns out to depend on them.
drop view if exists public.ticket_purchase_groups;
drop table if exists public.winners;
drop table if exists public.sms_logs;
drop table if exists public.tickets;
drop table if exists public.lotteries;
