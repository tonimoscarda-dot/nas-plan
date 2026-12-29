-- Naš plan — controllo degli avvisi ogni minuto.
-- Esegui DOPO aver pubblicato la funzione send-reminders.
--
-- PRIMA DI PREMERE RUN: sostituisci INCOLLA_QUI_LA_SECRET_KEY (riga 16) con la tua
-- Secret key, quella che inizia con sb_secret_ (Project Settings → API Keys → Secret keys).
-- La chiave resta nel tuo database (Vault): non incollarla in chat.

-- 1. Estensioni per i lavori programmati e le chiamate web
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

-- 2. Indirizzo del progetto e chiave, custoditi nel Vault
do $$
declare
  v_url text := 'https://kqoeyxjworfcalngdcdp.supabase.co';
  v_key text := 'INCOLLA_QUI_LA_SECRET_KEY';
  sid uuid;
begin
  if v_key not like 'sb_secret_%' then
    raise exception 'Metti la tua Secret key (sb_secret_...) al posto di INCOLLA_QUI_LA_SECRET_KEY';
  end if;
  select id into sid from vault.secrets where name = 'nas_plan_project_url';
  if sid is null then perform vault.create_secret(v_url, 'nas_plan_project_url'); else perform vault.update_secret(sid, v_url); end if;
  sid := null;
  select id into sid from vault.secrets where name = 'nas_plan_secret_key';
  if sid is null then perform vault.create_secret(v_key, 'nas_plan_secret_key'); else perform vault.update_secret(sid, v_key); end if;
end $$;

-- 3. Ogni minuto chiama la funzione send-reminders
select cron.unschedule(jobid) from cron.job where jobname = 'nas-plan-avvisi';
select cron.schedule(
  'nas-plan-avvisi',
  '* * * * *',
  $$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'nas_plan_project_url') || '/functions/v1/send-reminders',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'apikey', (select decrypted_secret from vault.decrypted_secrets where name = 'nas_plan_secret_key')
    ),
    body := '{"source":"cron"}'::jsonb
  ) as request_id;
  $$
);

-- Controllo: deve comparire una riga «nas-plan-avvisi · * * * * *»
select jobname, schedule, active from cron.job where jobname = 'nas-plan-avvisi';
