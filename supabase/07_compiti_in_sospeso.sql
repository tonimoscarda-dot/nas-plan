-- Naš plan — compiti «in aria»: scadenza a giorno preciso, entro una settimana, oppure senza data.
-- Esegui DOPO 05_tasks.sql e 06_urgenza.sql. Si può rieseguire senza danni.
--
-- due_kind = 'day'  → due è il giorno di scadenza
-- due_kind = 'week' → due è il lunedì della settimana di scadenza
-- due_kind = 'none' → nessuna data (due vuoto): il compito è «in sospeso»

alter table public.tasks add column if not exists due_kind text not null default 'day';
alter table public.tasks alter column due drop not null;

do $$ begin
  alter table public.tasks add constraint tasks_due_kind_check
    check (due_kind in ('day', 'week', 'none'));
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.tasks add constraint tasks_due_consistent
    check ((due_kind = 'none' and due is null) or (due_kind <> 'none' and due is not null));
exception when duplicate_object then null; end $$;

-- Controllo: deve dire «ok»
select 'ok' as compiti_in_sospeso;
