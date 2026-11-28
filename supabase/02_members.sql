-- Esegui DOPO aver creato i due utenti in Authentication → Users.
-- Sostituisci le due email con quelle che avete usato, poi Run.

insert into public.members (user_id, name)
select id, 'Toni' from auth.users where email = 'EMAIL_DI_TONI'
on conflict (user_id) do update set name = excluded.name;

insert into public.members (user_id, name)
select id, 'Daniela' from auth.users where email = 'EMAIL_DI_DANIELA'
on conflict (user_id) do update set name = excluded.name;

-- Controllo: devono comparire 2 righe
select m.name, u.email from public.members m join auth.users u on u.id = m.user_id;
