-- Naš plan · Il nostro piano — schema del database (Supabase / Postgres)
-- Esegui tutto questo file una volta: Supabase → SQL Editor → New query → incolla → Run.

-- 1. Membri: solo le persone in questa tabella vedono e modificano il calendario
create table if not exists public.members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_member()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where user_id = auth.uid());
$$;

-- 2. Categorie
create table if not exists public.categories (
  id text primary key,
  it text not null,
  hr text not null,
  color text not null check (color ~ '^#[0-9A-Fa-f]{6}$'),
  sort int not null default 100,
  deleted boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 3. Eventi
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 140),
  cat text,
  start_date date not null,
  end_date date not null,
  all_day boolean not null default true,
  t1 text check (t1 is null or t1 = '' or t1 ~ '^\d\d:\d\d$'),
  t2 text check (t2 is null or t2 = '' or t2 ~ '^\d\d:\d\d$'),
  place text default '',
  notes text default '',
  who text not null default 'both' check (who in ('toni','daniela','both')),
  rep text not null default 'none' check (rep in ('none','weekly','monthly','yearly')),
  until date,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index if not exists events_start_idx on public.events (start_date);

-- 4. Avvisi personali (ognuno vede solo i propri)
create table if not exists public.alerts (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  minutes int not null,
  primary key (user_id, event_id)
);

-- 5. Chi ha modificato e quando: compilato dal database, non dall'app
create or replace function public.touch_event()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(auth.uid(), new.created_by);
    new.created_at := coalesce(new.created_at, now());
  else
    new.created_by := old.created_by;
    new.created_at := old.created_at;
  end if;
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists events_touch on public.events;
create trigger events_touch before insert or update on public.events
  for each row execute function public.touch_event();

-- 6. Sicurezza (Row Level Security)
alter table public.members enable row level security;
alter table public.categories enable row level security;
alter table public.events enable row level security;
alter table public.alerts enable row level security;

drop policy if exists members_read on public.members;
create policy members_read on public.members for select to authenticated using (public.is_member());

drop policy if exists categories_all on public.categories;
create policy categories_all on public.categories for all to authenticated
  using (public.is_member()) with check (public.is_member());

drop policy if exists events_all on public.events;
create policy events_all on public.events for all to authenticated
  using (public.is_member()) with check (public.is_member());

drop policy if exists alerts_own on public.alerts;
create policy alerts_own on public.alerts for all to authenticated
  using (user_id = auth.uid() and public.is_member())
  with check (user_id = auth.uid() and public.is_member());

-- 7. Aggiornamenti in tempo reale
do $$ begin
  begin alter publication supabase_realtime add table public.events; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.categories; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.alerts; exception when duplicate_object then null; end;
end $$;

-- 8. Categorie iniziali
insert into public.categories (id, it, hr, color, sort) values
  ('comunita',   'Comunità',        'Zajednica',         '#2E9E5B', 0),
  ('lavoro',     'Lavoro',          'Posao',             '#2F6FDE', 1),
  ('svago',      'Svago',           'Slobodno vrijeme',  '#F08A24', 2),
  ('attivita',   'Attività',        'Aktivnosti',        '#8A4FD8', 3),
  ('viaggi',     'Viaggi',          'Putovanja',         '#12A6C9', 4),
  ('radio',      'Radio e teatro',  'Radio i kazalište', '#D93A3A', 5),
  ('casa',       'Casa e famiglia', 'Dom i obitelj',     '#A86B2D', 6),
  ('matrimonio', 'Matrimonio',      'Vjenčanje',         '#E0559B', 7)
on conflict (id) do nothing;
