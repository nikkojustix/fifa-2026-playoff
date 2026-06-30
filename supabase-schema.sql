create table if not exists public.bracket_state (
  id text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

alter table public.bracket_state enable row level security;

create or replace function public.set_bracket_state_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_bracket_state_updated_at on public.bracket_state;

create trigger set_bracket_state_updated_at
before update on public.bracket_state
for each row
execute function public.set_bracket_state_updated_at();

drop policy if exists "bracket_state_public_read" on public.bracket_state;
drop policy if exists "bracket_state_authenticated_insert" on public.bracket_state;
drop policy if exists "bracket_state_authenticated_update" on public.bracket_state;

create policy "bracket_state_public_read"
on public.bracket_state
for select
to anon, authenticated
using (id = 'main');

create policy "bracket_state_authenticated_insert"
on public.bracket_state
for insert
to authenticated
with check (id = 'main' and updated_by = auth.uid());

create policy "bracket_state_authenticated_update"
on public.bracket_state
for update
to authenticated
using (id = 'main')
with check (id = 'main' and updated_by = auth.uid());
