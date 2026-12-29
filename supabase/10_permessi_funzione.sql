-- Naš plan — permessi per la funzione send-reminders (ruolo service_role).
-- Si può rieseguire senza danni.

grant usage on schema public to service_role;
grant select, insert, update, delete on
  public.app_secrets, public.sent_log, public.notify_queue,
  public.push_subscriptions, public.notify_prefs,
  public.events, public.alerts, public.tasks, public.task_alerts,
  public.members, public.categories
to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Controllo: deve dire «ok»
select 'ok' as permessi;
