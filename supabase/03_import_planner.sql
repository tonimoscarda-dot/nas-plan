-- Naš plan — trasferimento dal planner precedente (28 eventi + categoria Salute).
-- Esegui una volta: Supabase → SQL Editor → New query → incolla → Run.
-- Se lo esegui di nuovo per errore, non crea doppioni.

insert into public.categories (id, it, hr, color, sort)
values ('salute', 'Salute', 'Zdravlje', '#3D8B8B', 8)
on conflict (id) do nothing;

with toni as (select user_id from public.members where name = 'Toni' limit 1),
src (title, cat, start_date, end_date, all_day, t1, t2, place, notes, who, created_at) as (values
  ('Cena Natalizia', 'lavoro', date '2026-12-10', date '2026-12-11', true, '', '', 'Noventa di Piave', 'Cena aziendale in Italia', 'toni', timestamptz '2026-11-28T13:29:34.645000+00:00'),
  ('Spettacolo', 'comunita', date '2026-12-09', date '2026-12-09', false, '18:30', '22:00', 'Gallesano, Comunità', 'Spettacolo di Petra B. Blaskovic', 'toni', timestamptz '2026-11-28T13:24:04.246000+00:00'),
  ('Bruno zove na Carbonaru CSA u 7', 'svago', date '2026-12-02', date '2026-12-02', false, '19:00', '23:00', 'Stinjan', '', 'daniela', timestamptz '2026-11-28T13:20:18.289000+00:00'),
  ('Uscita Barbana', 'comunita', date '2026-12-04', date '2026-12-04', false, '17:00', '21:00', 'Barbana, Istria', 'Uscita folklore a Barbana, solo canto della Serenata', 'toni', timestamptz '2026-11-28T13:21:20.283000+00:00'),
  ('Quiz', 'svago', date '2026-12-12', date '2026-12-12', false, '19:00', '23:00', 'Gallesano, Bar', 'Pub Quiz alla Comunità di Gallesano', 'both', timestamptz '2026-11-28T13:25:27.082000+00:00'),
  ('Mail dott.sa', 'salute', date '2027-03-05', date '2027-03-05', true, '', '', '', 'Inviare l''email alla dottoressa a Zagabria; prenotare l''appuntamento.', 'toni', timestamptz '2026-11-28T13:27:49.191000+00:00'),
  ('Ferie', 'viaggi', date '2026-12-23', date '2026-12-31', true, '', '', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Presentazione Libro', 'comunita', date '2026-12-05', date '2026-12-05', false, '18:00', '22:00', 'Gallesano, Comunità', 'Presentazione del libro di Edim Sahovic', 'toni', timestamptz '2026-11-28T13:22:07.719000+00:00'),
  ('Kristina', 'lavoro', date '2026-12-08', date '2026-12-08', false, '12:00', '13:00', 'Marina Polesana', '', 'daniela', timestamptz '2026-11-28T13:23:28.331000+00:00'),
  ('Il nostro matrimonio · Naše vjenčanje', 'matrimonio', date '2027-09-04', date '2027-09-04', true, '', '', '', '', 'both', timestamptz '2026-11-28T13:00:00+00:00'),
  ('Prove folklore', 'comunita', date '2026-12-02', date '2026-12-02', false, '17:00', '18:00', 'Gallesano, Comunità', 'Prove Serenata', 'toni', timestamptz '2026-11-28T13:19:25.650000+00:00'),
  ('Pranzo Lipik', 'comunita', date '2026-12-12', date '2026-12-12', false, '13:00', '16:00', 'Gallesano, Comunità', 'Pranzo con la CI di Lipik in Comunità', 'toni', timestamptz '2026-11-28T13:24:49.506000+00:00'),
  ('Dentista', 'salute', date '2027-01-04', date '2027-01-04', true, '', '', '', 'Inviare la mail al dentista per prendere appuntamento.', 'toni', timestamptz '2026-11-28T13:26:21.785000+00:00'),
  ('Smart working', 'lavoro', date '2026-12-03', date '2026-12-03', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-04', date '2026-12-04', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-09', date '2026-12-09', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-15', date '2026-12-15', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-16', date '2026-12-16', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-21', date '2026-12-21', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Smart working', 'lavoro', date '2026-12-22', date '2026-12-22', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-11-30', date '2026-11-30', false, '10:00', '18:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-01', date '2026-12-01', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-02', date '2026-12-02', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-07', date '2026-12-07', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-08', date '2026-12-08', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-14', date '2026-12-14', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-18', date '2026-12-18', false, '08:00', '16:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00'),
  ('Ufficio', 'lavoro', date '2026-12-17', date '2026-12-17', false, '09:00', '17:00', '', '', 'toni', timestamptz '2026-11-28T13:41:40+00:00')
)
insert into public.events (title, cat, start_date, end_date, all_day, t1, t2, place, notes, who, rep, created_by, created_at, updated_by)
select s.title, s.cat, s.start_date, s.end_date, s.all_day, s.t1, s.t2, s.place, s.notes, s.who, 'none',
       (select user_id from toni), s.created_at, (select user_id from toni)
from src s
where not exists (
  select 1 from public.events e
  where e.title = s.title and e.start_date = s.start_date and coalesce(e.t1,'') = s.t1
);

-- Controllo: deve dire 28
select count(*) as eventi from public.events;
