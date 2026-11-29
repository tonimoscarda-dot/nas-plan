-- Naš plan — urgenza dei compiti (1 = bassa, 2 = media, 3 = alta).
-- Esegui DOPO 05_tasks.sql. Si può rieseguire senza danni.

alter table public.tasks add column if not exists priority smallint not null default 2;
do $$ begin
  alter table public.tasks add constraint tasks_priority_check check (priority between 1 and 3);
exception when duplicate_object then null; end $$;

-- Controllo: deve dire «ok»
select 'ok' as urgenza;
