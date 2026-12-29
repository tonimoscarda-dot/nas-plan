// Naš plan — send-reminders
// Supabase Edge Function, chiamata ogni minuto da pg_cron (vedi supabase/09_cron.sql).
// Invia le notifiche push: avvisi di eventi e compiti, riepilogo del mattino,
// eventi «Insieme» dell'altra persona, compiti assegnati, notifiche di prova.
//
// GET  ?key=1  → chiave pubblica VAPID (la usa l'app per attivare le notifiche)
// POST         → controlla e invia (solo con la secret key nell'header apikey)
//
// Le chiavi VAPID vengono create al primo avvio e salvate nella tabella app_secrets:
// non passano mai dal browser né dalla chat.

const SUPA_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SECRET_KEYS: string[] = (() => {
  const out: string[] = [];
  try { const j = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}'); for (const v of Object.values(j)) if (typeof v === 'string') out.push(v); } catch (_) { /* nessuna */ }
  const legacy = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'); if (legacy) out.push(legacy);
  return out;
})();
const DB_KEY = SECRET_KEYS[0] ?? '';
const APP_URL = 'https://tonimoscarda-dot.github.io/nas-plan/';
const TZ = 'Europe/Zagreb';
const WINDOW = 15;          // minuti di tolleranza se il cron arriva in ritardo
const MORNING = 7 * 60 + 30; // 07:30
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'apikey, authorization, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

/* ---------- database (PostgREST con la secret key) ---------- */
async function rest(path: string, init: RequestInit & { prefer?: string } = {}): Promise<any> {
  const headers: Record<string, string> = { apikey: DB_KEY, 'Content-Type': 'application/json' };
  if (!DB_KEY.startsWith('sb_')) headers.Authorization = `Bearer ${DB_KEY}`;
  if (init.prefer) headers.Prefer = init.prefer;
  const r = await fetch(`${SUPA_URL}/rest/v1/${path}`, { ...init, headers });
  const text = await r.text();
  if (!r.ok) throw new Error(`${path.split('?')[0]}: ${r.status} ${text}`);
  return text ? JSON.parse(text) : null;
}

/* ---------- utilità ---------- */
const enc = (s: string) => new TextEncoder().encode(s);
const cat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s: string) => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); const p = t + '='.repeat((4 - t.length % 4) % 4); return Uint8Array.from(atob(p), c => c.charCodeAt(0)); };
const p2 = (n: number) => String(n).padStart(2, '0');

/* ---------- date (numeri di giorno, come nell'app) ---------- */
const dnOf = (y: number, m: number, d: number) => Math.floor(Date.UTC(y, m, d) / 864e5);
const parts = (dn: number) => { const d = new Date(dn * 864e5); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; };
const fromIso = (s: string | null | undefined) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s ?? '')) return NaN; const [y, m, d] = (s as string).split('-').map(Number); return dnOf(y, m - 1, d); };
const wd = (dn: number) => (new Date(dn * 864e5).getUTCDay() + 6) % 7;
const dim = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
function zagrebNow(at = new Date()) {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at);
  const g = (k: string) => Number(f.find(x => x.type === k)!.value);
  const dn = dnOf(g('year'), g('month') - 1, g('day'));
  const min = g('hour') * 60 + g('minute');
  return { dn, min, abs: dn * 1440 + min };
}
const tMin = (t: string | null | undefined) => /^\d\d:\d\d$/.test(t ?? '') ? Number(t!.slice(0, 2)) * 60 + Number(t!.slice(3)) : 0;

// Ripetizioni: stessa logica dell'app (app.js → occ)
function occ(ev: any, from: number, to: number) {
  const s = fromIso(ev.start_date); if (isNaN(s)) return [] as { s: number; e: number }[];
  let e = fromIso(ev.end_date); if (isNaN(e) || e < s) e = s; const dur = e - s;
  const until = isNaN(fromIso(ev.until)) ? Infinity : fromIso(ev.until);
  const out: { s: number; e: number }[] = []; const push = (o: number) => { if (o + dur >= from && o <= to) out.push({ s: o, e: o + dur }); };
  const rep = ev.rep || 'none';
  if (rep === 'weekly') { const k = Math.max(0, Math.ceil((from - dur - s) / 7)); for (let o = s + 7 * k, i = 0; o <= to && o <= until && i < 600; o += 7, i++) push(o); }
  else if (rep === 'monthly' || rep === 'yearly') {
    const [y, m, d] = parts(s); const step = rep === 'monthly' ? 1 : 12; const [fy, fm] = parts(Math.max(s, from - dur));
    let k = Math.max(0, Math.floor(((fy - y) * 12 + (fm - m)) / step) - 1);
    for (let i = 0; i < 400; i++, k++) { const t = m + k * step, Y = y + Math.floor(t / 12), M = ((t % 12) + 12) % 12; if (dnOf(Y, M, 1) > to) break; if (d <= dim(Y, M)) { const o = dnOf(Y, M, d); if (o > until) break; push(o); } }
  } else push(s);
  return out;
}

/* ---------- testi IT / HR ---------- */
const TX: Record<string, any> = {
  it: {
    dow: ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'],
    dm: (dn: number) => { const [, m, d] = parts(dn); return `${p2(d)}/${p2(m + 1)}`; },
    today: 'Oggi', tomorrow: 'Domani', at: 'alle', allDay: 'tutto il giorno',
    dueDay: (w: string) => `Scadenza: ${w}`, dueWeek: (a: string, b: string) => `Entro la settimana ${a} – ${b}`, noDue: 'Senza data',
    morningT: 'Buongiorno! Ecco la tua giornata', ev: (n: number) => n === 1 ? '1 evento' : `${n} eventi`, tk: (n: number) => n === 1 ? '1 compito' : `${n} compiti`,
    late: (n: number) => n === 1 ? '1 scaduto' : `${n} scaduti`,
    evNew: (a: string) => `Nuovo evento da ${a || 'Naš plan'}`, evUpd: (a: string) => `Evento modificato da ${a || 'Naš plan'}`,
    tkNew: (a: string) => `Nuovo compito per te da ${a || 'Naš plan'}`,
    testT: 'Naš plan', testB: 'Notifica di prova: funziona!',
  },
  hr: {
    dow: ['ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota', 'nedjelja'],
    dm: (dn: number) => { const [, m, d] = parts(dn); return `${p2(d)}.${p2(m + 1)}.`; },
    today: 'Danas', tomorrow: 'Sutra', at: 'u', allDay: 'cijeli dan',
    dueDay: (w: string) => `Rok: ${w}`, dueWeek: (a: string, b: string) => `Do kraja tjedna ${a} – ${b}`, noDue: 'Bez roka',
    morningT: 'Dobro jutro! Evo tvog dana', ev: (n: number) => `${n} ${pl(n, 'događaj', 'događaja', 'događaja')}`, tk: (n: number) => `${n} ${pl(n, 'zadatak', 'zadatka', 'zadataka')}`,
    late: (n: number) => `${n} ${pl(n, 'zakašnjeli', 'zakašnjela', 'zakašnjelih')}`,
    evNew: (a: string) => `Novi događaj – ${a || 'Naš plan'}`, evUpd: (a: string) => `Izmijenjen događaj – ${a || 'Naš plan'}`,
    tkNew: (a: string) => `Novi zadatak za tebe – ${a || 'Naš plan'}`,
    testT: 'Naš plan', testB: 'Probna obavijest: radi!',
  },
};
function pl(n: number, one: string, few: string, many: string) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? few : many; }
function whenTxt(L: any, dn: number, today: number, t1?: string | null, allDay?: boolean) {
  const day = dn === today ? L.today : dn === today + 1 ? L.tomorrow : `${cap(L.dow[wd(dn)])} ${L.dm(dn)}`;
  return allDay === false && t1 ? `${day} ${L.at} ${t1}` : day;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Web Push (RFC 8291 + VAPID RFC 8292) con WebCrypto ---------- */
type Vapid = { key: CryptoKey; pub: string };
async function loadVapid(): Promise<Vapid> {
  let rows = await rest('app_secrets?name=eq.vapid&select=value');
  if (!rows.length) {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']) as CryptoKeyPair;
    const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
    const pub = b64u(new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey)));
    await rest('app_secrets?on_conflict=name', { method: 'POST', prefer: 'resolution=ignore-duplicates', body: JSON.stringify({ name: 'vapid', value: { jwk, pub } }) });
    rows = await rest('app_secrets?name=eq.vapid&select=value');
  }
  const v = rows[0].value;
  const { key_ops: _k, ext: _e, ...jwk } = v.jwk;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  return { key, pub: v.pub };
}
async function vapidJwt(aud: string, v: Vapid) {
  const head = b64u(enc(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u(enc(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: APP_URL })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, v.key, enc(`${head}.${body}`)));
  return `${head}.${body}.${b64u(sig)}`;
}
async function hkdf(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, len: number) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
export async function encryptPayload(p256dh: string, authSecret: string, data: Uint8Array, asKp?: CryptoKeyPair, saltIn?: Uint8Array) {
  const ua = unb64u(p256dh), auth = unb64u(authSecret);
  const kp = asKp ?? await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']) as CryptoKeyPair;
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, kp.privateKey, 256));
  const ikm = await hkdf(auth, ecdh, cat(enc('WebPush: info\0'), ua, asPub), 32);
  const salt = saltIn ?? crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc('Content-Encoding: nonce\0'), 12);
  const ck = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, ck, cat(data, new Uint8Array([2]))));
  const head = new Uint8Array(21); head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65;
  return cat(head, asPub, ct);
}
async function sendPush(sub: any, payload: Record<string, unknown>, v: Vapid): Promise<number> {
  const body = await encryptPayload(sub.p256dh, sub.auth, enc(JSON.stringify(payload)));
  const jwt = await vapidJwt(new URL(sub.endpoint).origin, v);
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { TTL: '86400', Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: `vapid t=${jwt}, k=${v.pub}` },
    body,
  });
  await r.body?.cancel();
  return r.status;
}

/* ---------- il controllo di ogni minuto ---------- */
type Note = { user: string; key: string; title: string; body: string; tag: string };
export async function tick(at = new Date()) {
  const now = zagrebNow(at), td = now.dn;
  const [subs, prefsRows, events, alerts, tasks, talerts, queue] = await Promise.all([
    rest('push_subscriptions?select=endpoint,user_id,p256dh,auth'),
    rest('notify_prefs?select=*'),
    rest('events?select=id,title,start_date,end_date,all_day,t1,rep,until,place,who'),
    rest('alerts?select=user_id,event_id,minutes'),
    rest('tasks?select=id,title,due,due_kind,done,owner'),
    rest('task_alerts?select=user_id,task_id,minutes'),
    rest('notify_queue?sent_at=is.null&select=id,user_id,kind,ref_id,payload,created_at&order=id.asc&limit=200'),
  ]);
  const users = new Set<string>(subs.map((s: any) => s.user_id));
  const prefs: Record<string, any> = {}; for (const p of prefsRows) prefs[p.user_id] = p;
  const P = (u: string) => prefs[u] ?? { lang: 'it', morning: true, partner_events: true, assigned_tasks: true };
  const Lg = (u: string) => TX[P(u).lang] ?? TX.it;
  const evById: Record<string, any> = {}; for (const e of events) evById[e.id] = e;
  const notes: Note[] = [];
  const kindOf = (t: any) => ['day', 'week', 'none'].includes(t.due_kind) ? t.due_kind : 'day';
  const visibleTask = (t: any, u: string) => !t.owner || t.owner === u;

  // 1. Avvisi degli eventi
  for (const a of alerts) {
    if (!users.has(a.user_id)) continue; const ev = evById[a.event_id]; if (!ev) continue;
    for (const o of occ(ev, td - 8, td + 8)) {
      const st = o.s * 1440 + (ev.all_day === false ? tMin(ev.t1) : 0); const fire = st + a.minutes;
      if (fire <= now.abs && fire > now.abs - WINDOW) {
        const L = Lg(a.user_id);
        const body = [whenTxt(L, o.s, td, ev.t1, ev.all_day), ev.place].filter(Boolean).join(' · ');
        notes.push({ user: a.user_id, key: `e:${ev.id}:${o.s}:${a.user_id}:${a.minutes}`, title: ev.title, body, tag: `e-${ev.id}-${o.s}` });
      }
    }
  }
  // 2. Avvisi dei compiti
  const tById: Record<string, any> = {}; for (const t of tasks) tById[t.id] = t;
  for (const a of talerts) {
    if (!users.has(a.user_id)) continue; const t = tById[a.task_id];
    if (!t || t.done || kindOf(t) === 'none' || !t.due || !visibleTask(t, a.user_id)) continue;
    const due = fromIso(t.due); const fire = due * 1440 + a.minutes;
    if (fire <= now.abs && fire > now.abs - WINDOW) {
      const L = Lg(a.user_id);
      const body = kindOf(t) === 'week' ? L.dueWeek(L.dm(due), L.dm(due + 6)) : L.dueDay(whenTxt(L, due, td));
      notes.push({ user: a.user_id, key: `t:${t.id}:${t.due}:${a.user_id}:${a.minutes}`, title: t.title, body, tag: `t-${t.id}` });
    }
  }
  // 3. Riepilogo del mattino (07:30)
  if (now.min >= MORNING && now.min < MORNING + WINDOW) {
    for (const u of users) {
      if (P(u).morning === false) continue; const L = Lg(u);
      const todays = events.flatMap((ev: any) => occ(ev, td, td).map(() => ev))
        .sort((x: any, y: any) => (x.all_day === false ? tMin(x.t1) : -1) - (y.all_day === false ? tMin(y.t1) : -1));
      const open = tasks.filter((t: any) => !t.done && visibleTask(t, u));
      const dayT = open.filter((t: any) => kindOf(t) === 'day' && fromIso(t.due) <= td);
      const lateN = dayT.filter((t: any) => fromIso(t.due) < td).length;
      const cw = td - wd(td);
      const weekT = open.filter((t: any) => kindOf(t) === 'week' && Math.max(fromIso(t.due), cw) === cw);
      if (!todays.length && !dayT.length) continue;
      const lines: string[] = [];
      for (const ev of todays.slice(0, 4)) lines.push(`${ev.all_day === false && ev.t1 ? ev.t1 : '•'} ${ev.title}`);
      if (todays.length > 4) lines.push(`+${todays.length - 4}`);
      if (dayT.length) lines.push(`☐ ${L.tk(dayT.length)}${lateN ? ` (${L.late(lateN)})` : ''}: ${dayT.slice(0, 3).map((t: any) => t.title).join(', ')}`);
      if (weekT.length) lines.push(`☐ ${L.dueWeek(L.dm(cw), L.dm(cw + 6))}: ${weekT.length}`);
      const head = [todays.length ? L.ev(todays.length) : '', dayT.length ? L.tk(dayT.length) : ''].filter(Boolean).join(' · ');
      notes.push({ user: u, key: `m:${u}:${td}`, title: `${L.morningT} · ${head}`, body: lines.join('\n'), tag: `m-${td}` });
    }
  }
  // 4. Coda: eventi dell'altra persona, compiti assegnati, prove
  const done: number[] = []; const lastEvent = new Map<string, any>();
  for (const q of queue) {
    done.push(q.id);
    if (q.kind === 'event') { lastEvent.set(`${q.user_id}:${q.ref_id}`, q); continue; }
    if (!users.has(q.user_id)) continue; const L = Lg(q.user_id); const p = q.payload ?? {};
    if (q.kind === 'test') notes.push({ user: q.user_id, key: `q:${q.id}`, title: L.testT, body: L.testB, tag: `test-${q.id}` });
    if (q.kind === 'task' && P(q.user_id).assigned_tasks !== false) {
      const due = fromIso(p.due);
      const body = p.due_kind === 'none' || isNaN(due) ? L.noDue : p.due_kind === 'week' ? L.dueWeek(L.dm(due), L.dm(due + 6)) : L.dueDay(whenTxt(L, due, td));
      notes.push({ user: q.user_id, key: `q:${q.id}`, title: L.tkNew(p.actor), body: `${p.title}\n${body}`, tag: `t-${q.ref_id}` });
    }
  }
  for (const q of lastEvent.values()) {   // più modifiche allo stesso evento → una sola notifica
    if (!users.has(q.user_id) || P(q.user_id).partner_events === false) continue; const L = Lg(q.user_id); const p = q.payload ?? {};
    const s = fromIso(p.start), e = fromIso(p.end);
    const when = isNaN(s) ? '' : e > s ? `${whenTxt(L, s, td)} → ${L.dm(e)}` : whenTxt(L, s, td, p.t1, p.all_day);
    notes.push({ user: q.user_id, key: `q:${q.id}`, title: p.action === 'insert' ? L.evNew(p.actor) : L.evUpd(p.actor), body: `${p.title}\n${when}`, tag: `e-${q.ref_id}` });
  }
  if (done.length) await rest(`notify_queue?id=in.(${done.join(',')})`, { method: 'PATCH', body: JSON.stringify({ sent_at: new Date().toISOString() }) });

  // 5. Invio (ogni notifica una volta sola, anche se il cron parte due volte)
  let sent = 0, failed = 0, removed = 0;
  if (notes.length) {
    const claimed = await rest('sent_log?on_conflict=key', { method: 'POST', prefer: 'resolution=ignore-duplicates,return=representation', body: JSON.stringify(notes.map(n => ({ key: n.key }))) });
    const mine = new Set<string>((claimed ?? []).map((r: any) => r.key));
    const v = await loadVapid();
    for (const n of notes) {
      if (!mine.has(n.key)) continue;
      for (const s of subs.filter((x: any) => x.user_id === n.user && !x.gone)) {
        try {
          const st = await sendPush(s, { title: n.title, body: n.body, tag: n.tag, url: APP_URL }, v);
          if (st === 404 || st === 410) { s.gone = true; await rest(`push_subscriptions?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: 'DELETE' }); removed++; }
          else if (st >= 200 && st < 300) sent++; else failed++;
        } catch (_) { failed++; }
      }
    }
  }
  // Pulizia occasionale
  if (now.min === 3 * 60) {
    const old = new Date(Date.now() - 30 * 864e5).toISOString();
    await rest(`sent_log?sent_at=lt.${old}`, { method: 'DELETE' });
    await rest(`notify_queue?sent_at=lt.${old}`, { method: 'DELETE' });
  }
  return { notes: notes.length, sent, failed, removed };
}

/* ---------- HTTP ---------- */
export async function handle(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  const url = new URL(req.url);
  try {
    if (req.method === 'GET' && url.searchParams.has('key')) {
      const v = await loadVapid();
      return Response.json({ publicKey: v.pub }, { headers: CORS });
    }
    if (req.method === 'POST') {
      const k = req.headers.get('apikey') ?? '';
      if (!k || !SECRET_KEYS.includes(k)) return Response.json({ error: 'unauthorized' }, { status: 401, headers: CORS });
      return Response.json(await tick(), { headers: CORS });
    }
    return Response.json({ ok: true, app: 'Naš plan' }, { headers: CORS });
  } catch (e) {
    return Response.json({ error: String((e as Error)?.message ?? e) }, { status: 500, headers: CORS });
  }
}

if (typeof Deno !== 'undefined' && typeof Deno.serve === 'function') Deno.serve(handle);
