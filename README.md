# Naš plan · Il nostro piano

Calendario condiviso di Toni e Daniela: web app installabile su iPhone e Android, in italiano e croato.

- **Frontend:** pagina statica (HTML, CSS, JavaScript), pubblicata con GitHub Pages
- **Database e login:** Supabase (Postgres con Row Level Security, aggiornamenti in tempo reale)
- **Offline:** service worker (`sw.js`) e copia locale degli ultimi dati

## File

| File | Cosa contiene |
|---|---|
| `index.html` | Struttura e stile dell'app, schermata di accesso |
| `app.js` | Tutta la logica: calendario, eventi, categorie, avvisi, PDF |
| `config.js` | Indirizzo del progetto Supabase e chiave pubblica |
| `sw.js` | Service worker per l'uso offline |
| `manifest.webmanifest`, `icons/` | Nome, icona e colori dell'app installata |
| `vendor/supabase.js` | Libreria Supabase 2.119.0 |
| `fonts/` | Carattere Figtree, incluso nell'app |
| `supabase/01_schema.sql` | Tabelle, regole di sicurezza, categorie iniziali |
| `supabase/02_members.sql` | Chi fa parte del calendario |
| `supabase/04_controllo.sql` | Permessi e controllo dello stato del database |
| `supabase/05_tasks.sql` | Compiti (cose da fare entro un giorno) e loro avvisi |
| `supabase/06_urgenza.sql` | Urgenza dei compiti: bassa, media, alta |
| `supabase/07_compiti_in_sospeso.sql` | Scadenza dei compiti a giorno, a settimana o senza data («In sospeso») |
| `supabase/08_notifiche.sql` | Notifiche push: telefoni, preferenze, coda, avvisi all'altra persona |
| `supabase/functions/send-reminders/index.ts` | Funzione che ogni minuto invia le notifiche push |
| `supabase/09_cron.sql` | Avvia il controllo degli avvisi ogni minuto |
| `supabase/10_permessi_funzione.sql` | Permessi della funzione send-reminders sulle tabelle |
| `supabase/03_import_planner.sql` | Eventi trasferiti dal planner precedente (28 eventi, categoria Salute) |

## Installazione di Supabase (una volta sola)

1. **SQL Editor → New query**: incolla `supabase/01_schema.sql` e premi **Run**.
2. **Authentication → Users → Add user → Create new user**: crea Toni e Daniela con email e password, con **Auto Confirm User** attivo.
3. **Authentication → Sign In / Providers**: disattiva **Allow new users to sign up**, così nessun altro può registrarsi.
4. **SQL Editor**: incolla `supabase/02_members.sql`, metti le due email al posto di `EMAIL_DI_TONI` ed `EMAIL_DI_DANIELA` e premi **Run**. Devono comparire 2 righe.
5. Metti in `config.js` il **Project URL** e la **Publishable key**.

La Publishable key è pubblica per natura: i dati sono protetti dalle regole del database e solo i membri li vedono. Non mettere mai la secret / service_role key nel repository.

## Pubblicazione

**Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch **main**, cartella **/ (root)**.
L'app sarà su `https://NOME-UTENTE.github.io/nas-plan/`.

## Installazione sul telefono

- **iPhone:** apri l'indirizzo in **Safari** → Condividi → **Aggiungi alla schermata Home**.
- **Android:** apri l'indirizzo in **Chrome** → menu ⋮ → **Installa app** (oppure dal menu ☰ dell'app → «Installa l'app»).

## Notifiche push (una volta sola)

1. **SQL Editor**: esegui `supabase/08_notifiche.sql` (contiene già i permessi di `10_permessi_funzione.sql`).
2. **Edge Functions → Deploy a new function → Via Editor**: nome `send-reminders`, incolla `supabase/functions/send-reminders/index.ts`, premi **Deploy**.
3. Nei dettagli della funzione disattiva **Verify JWT** (la funzione controlla da sola la secret key).
4. **SQL Editor**: in `supabase/09_cron.sql` metti la tua Secret key (`sb_secret_…`) al posto di `INCOLLA_QUI_LA_SECRET_KEY` ed eseguilo.
5. Nell'app: menu ☰ → **Attiva le notifiche** → **Invia una notifica di prova**. Su iPhone serve l'app installata sulla schermata Home (iOS 16.4 o successivo).

La funzione crea da sola le chiavi VAPID al primo avvio e le salva nella tabella `app_secrets`.

## Prossime sessioni

- Eventuale file .apk per Android
