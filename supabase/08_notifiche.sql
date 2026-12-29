-- Naš plan — notifiche push sul telefono.
-- Esegui DOPO i file da 01 a 07. Si può rieseguire senza danni.

-- 1. Telefoni che ricevono le notifiche (ognuno vede e gestisce solo i propri)
create table if not exists public.push_subscriptions (
  endpoint text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  device text default '',
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
drop policy if exists push_own on public.push_subscriptions;
create policy push_own on public.push_subscriptions for all to authenticated
  using (user_id = auth.uid() and public.is_member())
  with check (user_id = auth.uid() and public.is_member());

-- 2. Preferenze: lingua delle notifiche e notifiche extra (attive di default)
create table if not exists public.notify_prefs (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  lang text not null default 'it' check (lang in ('it', 'hr')),
  morning boolean not null default true,         -- riepilogo del mattino alle 7:30
  partner_events boolean not null default true,  -- eventi «Insieme» dell'altra persona
  assigned_tasks boolean not null default true,  -- compiti assegnati dall'altra persona
  updated_at timestamptz not null default now()
);
alter table public.notify_prefs enable row level security;
drop policy if exists prefs_own on public.notify_prefs;
create policy prefs_own on public.notify_prefs for all to authenticated
  using (user_id = auth.uid() and public.is_member())
  with check (user_id = auth.uid() and public.is_member());

-- 3. Coda delle notifiche da inviare (la svuota la funzione send-reminders)
create table if not exists public.notify_queue (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('event', 'task', 'test')),
  ref_id uuid,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
create index if not exists notify_queue_pending on public.notify_queue (created_at) where sent_at is null;
alter table public.notify_queue enable row level security;
-- Dall'app si può solo chiedere una notifica di prova per sé
drop policy if exists queue_test_own on public.notify_queue;
create policy queue_test_own on public.notify_queue for insert to authenticated
  with check (user_id = auth.uid() and kind = 'test' and public.is_member());

-- 4. Tabelle interne della funzione (nessun accesso dall'app)
create table if not exists public.sent_log (
  key text primary key,
  sent_at timestamptz not null default now()
);
alter table public.sent_log enable row level security;

create table if not exists public.app_secrets (
  name text primary key,
  value jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.app_secrets enable row level security;

grant select, insert, update, delete on public.push_subscriptions, public.notify_prefs to authenticated;
grant insert on public.notify_queue to authenticated;
grant usage on schema public to service_role;
grant select, insert, update, delete on public.app_secrets, public.sent_log, public.notify_queue,
  public.push_subscriptions, public.notify_prefs, public.events, public.alerts, public.tasks,
  public.task_alerts, public.members, public.categories to service_role;
grant usage, select on all sequences in schema public to service_role;

-- 5. Avvisa l'altra persona quando un evento «Insieme» viene aggiunto o cambiato
create or replace function public.queue_event_change()
returns trigger language plpgsql security definer set search_path = public as $$
declare actor uuid := auth.uid(); actor_name text;
begin
  if actor is null or new.who <> 'both' then return new; end if;
  if tg_op = 'UPDATE'
     and new.title is not distinct from old.title
     and new.start_date = old.start_date and new.end_date = old.end_date
     and coalesce(new.t1, '') = coalesce(old.t1, '') and new.all_day = old.all_day
     and new.who = old.who then
    return new;  -- cambiate solo note, luogo o categoria: nessuna notifica
  end if;
  select name into actor_name from public.members where user_id = actor;
  insert into public.notify_queue (user_id, kind, ref_id, payload)
  select m.user_id, 'event', new.id,
         jsonb_build_object('actor', coalesce(actor_name, ''), 'title', new.title,
                            'start', new.start_date, 'end', new.end_date,
                            'all_day', new.all_day, 't1', coalesce(new.t1, ''),
                            'action', lower(tg_op))
  from public.members m
  where m.user_id <> actor;
  return new;
end $$;
drop trigger if exists events_notify on public.events;
create trigger events_notify after insert or update on public.events
  for each row execute function public.queue_event_change();

-- 6. Avvisa chi riceve un compito assegnato dall'altra persona
create or replace function public.queue_task_assigned()
returns trigger language plpgsql security definer set search_path = public as $$
declare actor uuid := auth.uid(); actor_name text;
begin
  if actor is null or new.owner is null or new.owner = actor then return new; end if;
  if tg_op = 'UPDATE' and old.owner is not distinct from new.owner then return new; end if;
  select name into actor_name from public.members where user_id = actor;
  insert into public.notify_queue (user_id, kind, ref_id, payload)
  values (new.owner, 'task', new.id,
          jsonb_build_object('actor', coalesce(actor_name, ''), 'title', new.title,
                             'due', new.due, 'due_kind', new.due_kind));
  return new;
end $$;
drop trigger if exists tasks_notify on public.tasks;
create trigger tasks_notify after insert or update on public.tasks
  for each row execute function public.queue_task_assigned();

-- Controllo: deve dire «ok»
select 'ok' as notifiche;
