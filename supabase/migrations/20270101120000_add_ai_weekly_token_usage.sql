-- Claude tokens (input + output) each student has used per Ulaanbaatar week, for the weekly AI limit.
-- Read and written only by the server (service role).
create table public.ai_weekly_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  -- Monday of the week, in Asia/Ulaanbaatar.
  week_start date not null,
  tokens bigint not null default 0 check (tokens >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, week_start)
);
alter table public.ai_weekly_usage enable row level security;
revoke all on public.ai_weekly_usage from anon, authenticated;
grant select, insert, update, delete on public.ai_weekly_usage to service_role;

-- Atomic, so an exam report and a weekly plan finishing together are both counted.
create function public.add_ai_tokens(p_user_id uuid, p_week_start date, p_tokens integer)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.ai_weekly_usage as u (user_id, week_start, tokens)
  values (p_user_id, p_week_start, greatest(p_tokens, 0))
  on conflict (user_id, week_start) do update set tokens = u.tokens + excluded.tokens, updated_at = now();
$$;

revoke execute on function public.add_ai_tokens(uuid, date, integer) from public, anon, authenticated;
grant execute on function public.add_ai_tokens(uuid, date, integer) to service_role;
