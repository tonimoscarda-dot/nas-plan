-- Naš plan — compiti / zadaci (cose da fare entro un giorno).
-- Esegui una volta: Supabase → SQL Editor → New query → incolla → Run. Si può rieseguire senza danni.
--
-- Visibilità:
--   owner vuoto (NULL)  = «Insieme»: lo vedete tutti e due
--   owner = un membro   = lo vede e lo modifica solo quella persona

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 140),
  due date not null,
  owner uuid references auth.users(id) on delete cascade,
  cat text,
  notes text default '',
  done boolean not null default false,
  done_at timestamptz,
  done_by uuid references auth.users(id) on delete set null,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
create index if not exists tasks_due_idx on public.tasks (due);

-- Chi ha creato/modificato: lo compila il database (stessa funzione degli eventi)
drop trigger if exists tasks_touch on public.tasks;
create trigger tasks_touch before insert or update on public.tasks
  for each row execute function public.touch_event();

-- Avvisi personali sui compiti
create table if not exists public.task_alerts (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  minutes int not null,
  primary key (user_id, task_id)
);

-- Sicurezza
alter table public.tasks enable row level security;
alter table public.task_alerts enable row level security;

drop policy if exists tasks_read on public.tasks;
create policy tasks_read on public.tasks for select to authenticated
  using (public.is_member() and (owner is null or owner = auth.uid()));

-- Si può creare un compito per sé, per l'altra persona o «Insieme»
drop policy if exists tasks_insert on public.tasks;
create policy tasks_insert on public.tasks for insert to authenticated
  with check (public.is_member() and (owner is null or owner in (select user_id from public.members)));

-- Si modifica o cancella solo ciò che si vede
drop policy if exists tasks_update on public.tasks;
create policy tasks_update on public.tasks for update to authenticated
  using (public.is_member() and (owner is null or owner = auth.uid()))
  with check (public.is_member() and (owner is null or owner in (select user_id from public.members)));

drop policy if exists tasks_delete on public.tasks;
create policy tasks_delete on public.tasks for delete to authenticated
  using (public.is_member() and (owner is null or owner = auth.uid()));

drop policy if exists task_alerts_own on public.task_alerts;
create policy task_alerts_own on public.task_alerts for all to authenticated
  using (user_id = auth.uid() and public.is_member())
  with check (user_id = auth.uid() and public.is_member());

grant select, insert, update, delete on public.tasks, public.task_alerts to authenticated;

-- Aggiornamenti in tempo reale
do $$ begin
  begin alter publication supabase_realtime add table public.tasks; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.task_alerts; exception when duplicate_object then null; end;
end $$;

-- Controllo: deve dire «ok»
select 'ok' as compiti;
