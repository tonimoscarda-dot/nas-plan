-- Naš plan — controllo e permessi. Si può eseguire tutte le volte che serve.

-- Permessi di lettura e scrittura per gli utenti che hanno fatto l'accesso
-- (le regole RLS continuano a decidere chi vede cosa)
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.members, public.categories, public.events, public.alerts to authenticated;
grant execute on function public.is_member() to authenticated;

-- Situazione attuale: copia qui sotto la riga che compare
select
  (select count(*) from public.events)      as eventi,
  (select count(*) from public.categories)  as categorie,
  (select count(*) from public.members)     as membri,
  (select string_agg(u.email || ' → ' || coalesce(m.name, 'NON MEMBRO'), ' | ')
     from auth.users u left join public.members m on m.user_id = u.id) as utenti;
