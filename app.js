{
/* ---------- i18n ---------- */
const p2=n=>String(n).padStart(2,'0');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hrPl=(n,one,few,many)=>{const a=n%10,b=n%100;return a===1&&b!==11?one:(a>=2&&a<=4&&(b<12||b>14))?few:many};
const L={
 it:{app:'Il nostro piano',sub:'Naš plan',month:'Mese',year:'Anno',agenda:'Agenda',today:'Oggi',
  months:['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],
  dowS:['lun','mar','mer','gio','ven','sab','dom'],dowL:['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'],
  date:(d,m,y)=>`${p2(d)}/${p2(m+1)}/${y}`,dm:(d,m)=>`${p2(d)}/${p2(m+1)}`,mt:(m,y)=>cap(L.it.months[m])+' '+y,yt:y=>String(y),
  at:'alle',cd:n=>n===1?'giorno al matrimonio':'giorni al matrimonio',cdToday:'Oggi ci sposiamo!',cdAfter:n=>n===1?'giorno di matrimonio':'giorni di matrimonio',
  cdTitle:'Apri il planner di nozze «Naše vjenčanje»',prev:'Mese precedente',next:'Mese successivo',prevY:'Anno precedente',nextY:'Anno successivo',
  legend:'Categorie: tocca per mostrare o nascondere',hol:'Festività',editCats:'Categorie…',add:'Nuovo evento',exp:'Esporta',
  noEv:'Nessun evento in questo giorno.',addDay:'Aggiungi in questo giorno',loading:'Sto caricando gli eventi…',
  timeout:'Non riesco a raggiungere il database: gli eventi potrebbero non essere aggiornati.',offline:'Sei offline: vedi l’ultima versione salvata. Potrai aggiungere e modificare eventi quando torni online.',
  ro:'Puoi solo guardare: per aggiungere e modificare eventi serve un invito con permesso di modifica.',
  allDay:'Tutto il giorno',newEv:'Nuovo evento',editEv:'Modifica evento',save:'Salva',cancel:'Annulla',close:'Chiudi',del:'Elimina evento',
  fTitle:'Titolo',fCat:'Categoria',fStart:'Inizio',fEnd:'Fine',fFrom:'Dalle',fTo:'Alle',fPlace:'Luogo',fNotes:'Note',fWho:'Chi partecipa',
  who:{toni:'Toni',daniela:'Daniela',both:'Insieme'},whoS:{toni:'Toni',daniela:'Daniela',both:'Insieme'},
  fRep:'Ripetizione',rep:{none:'Nessuna',weekly:'Ogni settimana',monthly:'Ogni mese',yearly:'Ogni anno'},fUntil:'Ripeti fino al (facoltativo)',
  repNote:'Le modifiche valgono per tutte le ripetizioni.',
  tWeek:'Settimana',prevW:'Settimana precedente',nextW:'Settimana successiva',todo:'Da fare',late:'Scaduti, ancora da fare',addTask:'Compito',addEv:'Evento',newTask:'Nuovo compito',editTask:'Modifica compito',
  fDue:'Entro il',fFor:'Per chi',noCat:'Nessuna',forOther:n=>`Lo vedrà solo ${n}: dopo il salvataggio non comparirà più nella tua lista.`,forMe:'Lo vedi solo tu.',forBoth:'Lo vedete tutti e due.',
  dueTxt:dn=>`entro ${L.it.dowL[wd(dn)]} ${fDM(dn)}`,markDone:'Segna come fatto',markUndo:'Segna come da fare',doneBy:'Fatto:',delTask:'Elimina compito',delTaskQ:'Eliminare questo compito?',delTaskSub:'Sparirà per tutti quelli che lo vedono.',taskDel:'Compito eliminato',
  fDueKind:'Scadenza',dk:{day:'Giorno',week:'Settimana',none:'Senza data'},fWeekSel:'Entro la settimana',thisWk:'questa settimana',nextWk:'prossima settimana',
  wkBox:'Entro la settimana',inAir:'In sospeso',inAirT:'Compiti in sospeso',inAirEmpty:'Nessun compito in sospeso.',inAirHint:'Quando saprai la data, apri il compito e scegli «Giorno» o «Settimana».',addInAir:'Compito senza data',
  dueWeekTxt:ws=>`entro la settimana ${fDM(ws)} – ${fDM(ws+6)}`,noDue:'senza data',moved:ws=>`spostato dalla settimana del ${fDM(ws)}`,doneList:'Fatti',
  alW:[[null,'Nessun avviso'],[540,'Lunedì di quella settimana alle 9:00'],[6300,'Venerdì di quella settimana alle 9:00']],
  tDone:'Fatto ✓',fPrio:'Urgenza',prio:{1:'Bassa',2:'Media',3:'Alta'},od:n=>n===1?'Scaduto ieri':`Scaduto da ${n} giorni`,nTasks:n=>n===1?'1 compito':`${n} compiti`,
  nT:'Notifiche su questo telefono',nOn:'Attiva le notifiche',nOff:'Disattiva su questo telefono',nActive:'Attive su questo telefono.',nInactive:'Non ancora attive su questo telefono.',
  nDenied:'Le notifiche sono bloccate: sbloccale nelle impostazioni del telefono per Naš plan, poi riprova.',nUnsup:'Questo browser non supporta le notifiche.',
  nIOS:'Su iPhone le notifiche funzionano solo con l’app installata: in Safari tocca Condividi → «Aggiungi alla schermata Home», poi apri Naš plan dall’icona.',
  nTest:'Invia una notifica di prova',nTestSent:'Prova inviata: arriverà entro un minuto.',nMorning:'Riepilogo del mattino (7:30)',nPartner:'Eventi «Insieme» dell’altra persona',nAssigned:'Compiti assegnati a me',
  nErr:'Non è stato possibile attivare le notifiche. Riprova.',nWork:'Un momento…',nExtra:'Notifiche extra',
  fAlert:'Avviso (solo per te)',alertHint:'Arriva come notifica sui telefoni dove le notifiche sono attive (menu ☰ → Notifiche) e compare anche nel riquadro «Promemoria».',
  alT:[[null,'Nessun avviso'],[0,'All’inizio dell’evento'],[-10,'10 minuti prima'],[-30,'30 minuti prima'],[-60,'1 ora prima'],[-120,'2 ore prima'],[-1440,'1 giorno prima']],
  alA:[[null,'Nessun avviso'],[540,'Il giorno stesso alle 9:00'],[-900,'Il giorno prima alle 9:00'],[-2340,'2 giorni prima alle 9:00'],[-9540,'Una settimana prima alle 9:00']],
  remT:'Promemoria',remX:'Nascondi questo promemoria',alertOn:'Avviso attivo',
  eTitle:'Scrivi un titolo.',eEnd:'La fine è prima dell’inizio.',eTime:'L’orario di fine è prima di quello di inizio.',
  created:'Aggiunto da',updated:'Ultima modifica:',someone:'Qualcuno',
  delQ:'Eliminare questo evento?',delSub:'Sparirà dal calendario di entrambi.',delRep:'Sparirà dal calendario di entrambi, con tutte le ripetizioni.',delYes:'Sì, elimina',
  saved:'Salvato',deleted:'Evento eliminato',saveErr:'Non salvato. Riprova.',quota:'Il database è pieno: elimina qualche evento vecchio.',
  catsT:'Categorie',catIt:'Nome in italiano',catHr:'Nome in croato',catNew:'Aggiungi categoria',catDelQ:'Eliminare la categoria?',
  catDelSub:n=>n?`${n} ${n===1?'evento resterà':'eventi resteranno'} senza categoria.`:'Nessun evento usa questa categoria.',catNone:'Senza categoria',
  similar:n=>`Colore molto simile a «${n}»: sarà difficile distinguerli.`,catHint:'Le modifiche si salvano subito e valgono per entrambi.',newCat:'Nuova categoria',
  expT:'Menu',pdfP:'Stampa o salva il mese come PDF.',out:'Esci',outS:m=>`Connesso come ${m}`,outQ:'Uscire da Naš plan su questo telefono?',outSub:'Per rientrare serviranno di nuovo email e password.',install:'Installa l’app',installS:'Aggiungila alla schermata Home: si apre a schermo intero, come un’app.',iosHint:'Su iPhone: tocca Condividi in Safari e poi «Aggiungi alla schermata Home».',
  login:'Accedi',email:'Email',pass:'Password',enter:'Entra',badLogin:'Email o password non corrette.',noNet:'Nessuna connessione: riprova quando sei online.',notMember:'Questo account non fa parte di Naš plan.',loginSub:'Il calendario di Toni e Daniela.',icsB:'Calendario (.ics in un file .zip)',icsS:'Tutti gli eventi, da importare in Google Calendar o nel Calendario dell’iPhone.',
  icsHelp:'iPhone: apri lo .zip in File, poi tocca il file .ics e scegli «Aggiungi tutto». Google Calendar (da computer): estrai lo .zip, poi Impostazioni → Importa ed esporta.',
  pdfB:'PDF del mese',pdfS:m=>`${m}, pronto da stampare o inviare.`,fSaved:'File salvato',fDecl:'Download annullato',fNo:'Il download non è disponibile qui: apri la pagina in un browser.',fBusy:'Un download è già in corso, riprova tra poco.',
  week:'Settimana',thisW:'Questa settimana',nextW:'Prossima settimana',agEmpty:'Nessun evento nei prossimi sei mesi. Tocca + per aggiungerne uno.',
  until:'fino al',yLeg:'Tocca un mese per aprirlo. Bordo rosso: festività; bordo rosa: il matrimonio.',dayOf:(n,t)=>`${n} eventi`,
  wedding:'Il nostro matrimonio'},
 hr:{app:'Naš plan',sub:'Il nostro piano',month:'Mjesec',year:'Godina',agenda:'Raspored',today:'Danas',
  months:['siječanj','veljača','ožujak','travanj','svibanj','lipanj','srpanj','kolovoz','rujan','listopad','studeni','prosinac'],
  dowS:['pon','uto','sri','čet','pet','sub','ned'],dowL:['ponedjeljak','utorak','srijeda','četvrtak','petak','subota','nedjelja'],
  date:(d,m,y)=>`${p2(d)}.${p2(m+1)}.${y}.`,dm:(d,m)=>`${p2(d)}.${p2(m+1)}.`,mt:(m,y)=>cap(L.hr.months[m])+' '+y+'.',yt:y=>y+'.',
  at:'u',cd:n=>hrPl(n,'dan do vjenčanja','dana do vjenčanja','dana do vjenčanja'),cdToday:'Danas je vjenčanje!',cdAfter:n=>hrPl(n,'dan u braku','dana u braku','dana u braku'),
  cdTitle:'Otvori planer vjenčanja «Naše vjenčanje»',prev:'Prethodni mjesec',next:'Sljedeći mjesec',prevY:'Prethodna godina',nextY:'Sljedeća godina',
  legend:'Kategorije: dodirni za prikaz ili skrivanje',hol:'Blagdani',editCats:'Kategorije…',add:'Novi događaj',exp:'Izvoz',
  noEv:'Nema događaja za ovaj dan.',addDay:'Dodaj na ovaj dan',loading:'Učitavam događaje…',
  timeout:'Ne mogu dohvatiti bazu podataka: događaji možda nisu ažurni.',offline:'Nisi na mreži: vidiš zadnju spremljenu verziju. Događaje ćeš moći dodavati i mijenjati kad se ponovno povežeš.',
  ro:'Možeš samo pregledavati: za dodavanje i uređivanje događaja treba ti pozivnica s pravom uređivanja.',
  allDay:'Cijeli dan',newEv:'Novi događaj',editEv:'Uredi događaj',save:'Spremi',cancel:'Odustani',close:'Zatvori',del:'Izbriši događaj',
  fTitle:'Naslov',fCat:'Kategorija',fStart:'Početak',fEnd:'Završetak',fFrom:'Od',fTo:'Do',fPlace:'Mjesto',fNotes:'Bilješke',fWho:'Tko sudjeluje',
  who:{toni:'Toni',daniela:'Daniela',both:'Zajedno'},whoS:{toni:'Toni',daniela:'Daniela',both:'Zajedno'},
  fRep:'Ponavljanje',rep:{none:'Ne ponavlja se',weekly:'Svaki tjedan',monthly:'Svaki mjesec',yearly:'Svake godine'},fUntil:'Ponavljaj do (neobavezno)',
  repNote:'Izmjene vrijede za sva ponavljanja.',
  tWeek:'Tjedan',prevW:'Prethodni tjedan',nextW:'Sljedeći tjedan',todo:'Zadaci',late:'Rok je prošao, još nije gotovo',addTask:'Zadatak',addEv:'Događaj',newTask:'Novi zadatak',editTask:'Uredi zadatak',
  fDue:'Rok',fFor:'Za koga',noCat:'Bez kategorije',forOther:n=>`Vidjet će ga samo ${n}: nakon spremanja više se neće pojaviti na tvom popisu.`,forMe:'Vidiš ga samo ti.',forBoth:'Vidite ga oboje.',
  dueTxt:dn=>`rok: ${L.hr.dowL[wd(dn)]}, ${fDM(dn)}`,markDone:'Označi kao gotovo',markUndo:'Označi kao nedovršeno',doneBy:'Gotovo:',delTask:'Izbriši zadatak',delTaskQ:'Izbrisati ovaj zadatak?',delTaskSub:'Nestat će za sve koji ga vide.',taskDel:'Zadatak je izbrisan',
  fDueKind:'Rok',dk:{day:'Dan',week:'Tjedan',none:'Bez roka'},fWeekSel:'Do kraja tjedna',thisWk:'ovaj tjedan',nextWk:'sljedeći tjedan',
  wkBox:'Do kraja tjedna',inAir:'Na čekanju',inAirT:'Zadaci na čekanju',inAirEmpty:'Nema zadataka na čekanju.',inAirHint:'Kad saznaš datum, otvori zadatak i odaberi «Dan» ili «Tjedan».',addInAir:'Zadatak bez roka',
  dueWeekTxt:ws=>`do kraja tjedna ${fDM(ws)} – ${fDM(ws+6)}`,noDue:'bez roka',moved:ws=>`prebačeno iz tjedna ${fDM(ws)}`,doneList:'Gotovo',
  alW:[[null,'Bez podsjetnika'],[540,'Ponedjeljak tog tjedna u 9:00'],[6300,'Petak tog tjedna u 9:00']],
  tDone:'Gotovo ✓',fPrio:'Hitnost',prio:{1:'Niska',2:'Srednja',3:'Visoka'},od:n=>n===1?'Rok je istekao jučer':`Rok je istekao prije ${n} ${hrPl(n,'dan','dana','dana')}`,nTasks:n=>`${n} ${hrPl(n,'zadatak','zadatka','zadataka')}`,
  nT:'Obavijesti na ovom mobitelu',nOn:'Uključi obavijesti',nOff:'Isključi na ovom mobitelu',nActive:'Uključene na ovom mobitelu.',nInactive:'Još nisu uključene na ovom mobitelu.',
  nDenied:'Obavijesti su blokirane: odblokiraj ih u postavkama mobitela za Naš plan pa pokušaj ponovno.',nUnsup:'Ovaj preglednik ne podržava obavijesti.',
  nIOS:'Na iPhoneu obavijesti rade samo s instaliranom aplikacijom: u Safariju dodirni Dijeli → «Dodaj na početni zaslon», zatim otvori Naš plan preko ikone.',
  nTest:'Pošalji probnu obavijest',nTestSent:'Proba je poslana: stići će unutar minute.',nMorning:'Jutarnji pregled (7:30)',nPartner:'Događaji «Zajedno» druge osobe',nAssigned:'Zadaci dodijeljeni meni',
  nErr:'Uključivanje obavijesti nije uspjelo. Pokušaj ponovno.',nWork:'Trenutak…',nExtra:'Dodatne obavijesti',
  fAlert:'Podsjetnik (samo za tebe)',alertHint:'Stiže kao obavijest na mobitelima na kojima su obavijesti uključene (izbornik ☰ → Obavijesti) i pojavljuje se u okviru «Podsjetnici».',
  alT:[[null,'Bez podsjetnika'],[0,'Na početku događaja'],[-10,'10 minuta prije'],[-30,'30 minuta prije'],[-60,'1 sat prije'],[-120,'2 sata prije'],[-1440,'1 dan prije']],
  alA:[[null,'Bez podsjetnika'],[540,'Isti dan u 9:00'],[-900,'Dan prije u 9:00'],[-2340,'2 dana prije u 9:00'],[-9540,'Tjedan dana prije u 9:00']],
  remT:'Podsjetnici',remX:'Sakrij ovaj podsjetnik',alertOn:'Podsjetnik je uključen',
  eTitle:'Upiši naslov.',eEnd:'Završetak je prije početka.',eTime:'Završno vrijeme je prije početnog.',
  created:'Dodano:',updated:'Zadnja izmjena:',someone:'Netko',
  delQ:'Izbrisati ovaj događaj?',delSub:'Nestat će iz kalendara za oboje.',delRep:'Nestat će iz kalendara za oboje, sa svim ponavljanjima.',delYes:'Da, izbriši',
  saved:'Spremljeno',deleted:'Događaj je izbrisan',saveErr:'Nije spremljeno. Pokušaj ponovno.',quota:'Baza podataka je puna: izbriši neke stare događaje.',
  catsT:'Kategorije',catIt:'Naziv na talijanskom',catHr:'Naziv na hrvatskom',catNew:'Dodaj kategoriju',catDelQ:'Izbrisati kategoriju?',
  catDelSub:n=>n?`${n} ${hrPl(n,'događaj ostat će','događaja ostat će','događaja ostat će')} bez kategorije.`:'Nijedan događaj ne koristi ovu kategoriju.',catNone:'Bez kategorije',
  similar:n=>`Boja je vrlo slična boji kategorije «${n}»: teško ćete ih razlikovati.`,catHint:'Izmjene se odmah spremaju i vrijede za oboje.',newCat:'Nova kategorija',
  expT:'Izbornik',pdfP:'Ispiši ili spremi mjesec kao PDF.',out:'Odjava',outS:m=>`Prijavljen/a kao ${m}`,outQ:'Odjaviti se iz Naš plana na ovom mobitelu?',outSub:'Za ponovnu prijavu trebat će ti e-pošta i lozinka.',install:'Instaliraj aplikaciju',installS:'Dodaj je na početni zaslon: otvara se preko cijelog zaslona, kao aplikacija.',iosHint:'Na iPhoneu: u Safariju dodirni Dijeli pa «Dodaj na početni zaslon».',
  login:'Prijava',email:'E-pošta',pass:'Lozinka',enter:'Prijavi se',badLogin:'Pogrešna e-pošta ili lozinka.',noNet:'Nema veze s internetom: pokušaj kad budeš na mreži.',notMember:'Ovaj račun nije dio Naš plana.',loginSub:'Kalendar Tonija i Daniele.',icsB:'Kalendar (.ics u .zip datoteci)',icsS:'Svi događaji, za uvoz u Google kalendar ili kalendar na iPhoneu.',
  icsHelp:'iPhone: otvori .zip u aplikaciji Datoteke, dodirni .ics datoteku i odaberi «Dodaj sve». Google kalendar (na računalu): raspakiraj .zip, zatim Postavke → Uvoz i izvoz.',
  pdfB:'PDF mjeseca',pdfS:m=>`${m}, spreman za ispis ili slanje.`,fSaved:'Datoteka je spremljena',fDecl:'Preuzimanje je otkazano',fNo:'Preuzimanje ovdje nije dostupno: otvori stranicu u pregledniku.',fBusy:'Preuzimanje je već u tijeku, pokušaj malo kasnije.',
  week:'Tjedan',thisW:'Ovaj tjedan',nextW:'Sljedeći tjedan',agEmpty:'Nema događaja u idućih šest mjeseci. Dodirni + za novi događaj.',
  until:'do',yLeg:'Dodirni mjesec da ga otvoriš. Crveni rub: blagdan; ružičasti rub: vjenčanje.',dayOf:(n)=>`${n} ${hrPl(n,'događaj','događaja','događaja')}`,
  wedding:'Naše vjenčanje'}
};
L.it.dayOf=n=>n===1?'1 evento':`${n} eventi`;

/* ---------- default categories ---------- */
const DEF=[
 {id:'comunita',it:'Comunità',hr:'Zajednica',color:'#2E9E5B'},
 {id:'lavoro',it:'Lavoro',hr:'Posao',color:'#2F6FDE'},
 {id:'svago',it:'Svago',hr:'Slobodno vrijeme',color:'#F08A24'},
 {id:'attivita',it:'Attività',hr:'Aktivnosti',color:'#8A4FD8'},
 {id:'viaggi',it:'Viaggi',hr:'Putovanja',color:'#12A6C9'},
 {id:'radio',it:'Radio e teatro',hr:'Radio i kazalište',color:'#D93A3A'},
 {id:'casa',it:'Casa e famiglia',hr:'Dom i obitelj',color:'#A86B2D'},
 {id:'matrimonio',it:'Matrimonio',hr:'Vjenčanje',color:'#E0559B'}
].map((c,i)=>({...c,order:i}));
const NONE={id:'_none',it:'Senza categoria',hr:'Bez kategorije',color:'#8A9199',order:999};
const WED_DN=Math.floor(Date.UTC(2027,8,4)/864e5);

/* ---------- date helpers (day numbers, UTC based) ---------- */
const dnOf=(y,m,d)=>Math.floor(Date.UTC(y,m,d)/864e5);
const parts=dn=>{const d=new Date(dn*864e5);return[d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()]};
const iso=dn=>{const[y,m,d]=parts(dn);return`${y}-${p2(m+1)}-${p2(d)}`};
const fromIso=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return NaN;const[y,m,d]=s.split('-').map(Number);return dnOf(y,m-1,d)};
const wd=dn=>(new Date(dn*864e5).getUTCDay()+6)%7;
const dim=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate();
const zgFmt=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Zagreb',year:'numeric',month:'2-digit',day:'2-digit'});
const todayDn=()=>fromIso(zgFmt.format(new Date()));
const fD=dn=>{const[y,m,d]=parts(dn);return T().date(d,m,y)};
const fDM=dn=>{const[,m,d]=parts(dn);return T().dm(d,m)};
const fLong=dn=>cap(T().dowL[wd(dn)])+', '+fD(dn);
const fStamp=ms=>{if(!ms)return'';const z=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Zagreb',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(ms));const g=t=>z.find(x=>x.type===t)?.value;return T().date(+g('day'),+g('month')-1,+g('year'))+' '+T().at+' '+g('hour')+':'+g('minute')};

/* ---------- Croatian public holidays (NN 110/19, 72/25) ---------- */
const HN={
 ny:['Capodanno','Nova godina'],ep:['Epifania','Sveta tri kralja'],ea:['Pasqua','Uskrs'],em:['Lunedì dell’Angelo','Uskrsni ponedjeljak'],
 lab:['Festa del lavoro','Praznik rada'],st:['Giornata della statualità','Dan državnosti'],cc:['Corpus Domini','Tijelovo'],
 af:['Giornata della lotta antifascista','Dan antifašističke borbe'],vi:['Giornata della vittoria e del ringraziamento patrio','Dan pobjede i domovinske zahvalnosti'],
 as:['Assunzione di Maria','Velika Gospa'],os:['Ognissanti','Svi sveti'],vu:['Giornata del ricordo di Vukovar e Škabrnja','Dan sjećanja na žrtvu Vukovara i Škabrnje'],
 xm:['Natale','Božić'],ss:['Santo Stefano','Sveti Stjepan']};
const hcache={};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return dnOf(y,mo-1,da)}
function hols(y){if(hcache[y])return hcache[y];const E=easter(y),M=new Map();
 [[dnOf(y,0,1),'ny'],[dnOf(y,0,6),'ep'],[E,'ea'],[E+1,'em'],[dnOf(y,4,1),'lab'],[dnOf(y,4,30),'st'],[E+60,'cc'],[dnOf(y,5,22),'af'],[dnOf(y,7,5),'vi'],[dnOf(y,7,15),'as'],[dnOf(y,10,1),'os'],[dnOf(y,10,18),'vu'],[dnOf(y,11,25),'xm'],[dnOf(y,11,26),'ss']].forEach(([d,k])=>M.set(d,k));
 return hcache[y]=M}
const holOf=dn=>{const k=hols(parts(dn)[0]).get(dn);return k?HN[k][lang==='hr'?1:0]:null};

/* ---------- state ---------- */
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=ls.get('np.lang');if(lang!=='it'&&lang!=='hr')lang=(navigator.language||'').toLowerCase().startsWith('hr')?'hr':'it';
const T=()=>L[lang];
const td0=todayDn();
const S={view:ls.get('np.view')||'month',y:parts(td0)[0],m:parts(td0)[1],yy:parts(td0)[0],sel:td0,
 hidden:new Set(JSON.parse(ls.get('np.hidden')||'[]')),alerts:{},tasks:[],talerts:{},wk:td0-wd(td0),dis:new Set(JSON.parse(ls.get('np.dis')||'[]')),events:[],dbCats:{},me:null,canWrite:true,loaded:false,note:''};
if(!['month','year','week','agenda'].includes(S.view))S.view='month';
let sb=null,MEMBERS={},deferredInstall=null;
S.online=navigator.onLine;S.authed=false;S.email='';
const canWrite=()=>S.online&&S.authed&&!!sb;
const cache={save(){try{localStorage.setItem('np.cache',JSON.stringify({events:S.events,cats:S.dbCats,alerts:S.alerts,members:MEMBERS,tasks:S.tasks,talerts:S.talerts}))}catch(e){}},
 load(){try{const c=JSON.parse(localStorage.getItem('np.cache')||'null');if(c){S.events=c.events||[];S.dbCats=c.cats||{};S.alerts=c.alerts||{};MEMBERS=c.members||{};S.tasks=c.tasks||[];S.talerts=c.talerts||{};S.loaded=true}}catch(e){}}};

/* ---------- utilities ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okHex=h=>/^#[0-9a-fA-F]{6}$/.test(h||'')?h:'#8A9199';
const lum=h=>{const f=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4};const n=parseInt(h.slice(1),16);return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const inkOn=h=>{const l=lum(okHex(h));return (1.05)/(l+.05)>(l+.05)/(.0094+.05)?'#FFFFFF':'#14181C'};
const lab=h=>{const f=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4};const n=parseInt(okHex(h).slice(1),16),r=f(n>>16),g=f(n>>8&255),b=f(n&255);const q=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116;const X=q((r*.4124+g*.3576+b*.1805)/.95047),Y=q(r*.2126+g*.7152+b*.0722),Z=q((r*.0193+g*.1192+b*.9505)/1.08883);return[116*Y-16,500*(X-Y),200*(Y-Z)]};
const dE=(a,b)=>{const x=lab(a),y=lab(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
let toastT;function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}

function cats(){const m={};DEF.forEach(c=>m[c.id]={...c});
 for(const[id,d]of Object.entries(S.dbCats)){if(d.deleted){delete m[id];continue}m[id]={id,it:String(d.it||m[id]?.it||''),hr:String(d.hr||m[id]?.hr||''),color:okHex(d.color||m[id]?.color),order:typeof d.order==='number'?d.order:(m[id]?.order??500)}}
 return Object.values(m).sort((a,b)=>a.order-b.order)}
let CATS=cats();const catMap=()=>{const m={};CATS.forEach(c=>m[c.id]=c);return m};let CM=catMap();
const catOf=id=>CM[id]||NONE;
const cname=c=>(lang==='hr'?c.hr:c.it)||c.it||c.hr||'—';
const visible=ev=>!S.hidden.has(CM[ev.cat]?ev.cat:'_none');

/* ---------- recurrence ---------- */
function occ(ev,from,to){const s=fromIso(ev.start);if(isNaN(s))return[];let e=fromIso(ev.end);if(isNaN(e)||e<s)e=s;const dur=e-s;
 const until=isNaN(fromIso(ev.until))?Infinity:fromIso(ev.until);const out=[];const push=o=>{if(o+dur>=from&&o<=to)out.push({ev,s:o,e:o+dur})};
 const rep=ev.rep||'none';
 if(rep==='weekly'){let k=Math.max(0,Math.ceil((from-dur-s)/7));for(let o=s+7*k,i=0;o<=to&&o<=until&&i<600;o+=7,i++)push(o)}
 else if(rep==='monthly'||rep==='yearly'){const[y,m,d]=parts(s);const step=rep==='monthly'?1:12;const[fy,fm]=parts(Math.max(s,from-dur));let k=Math.max(0,Math.floor(((fy-y)*12+(fm-m))/step)-1);
  for(let i=0;i<400;i++,k++){const t=m+k*step,Y=y+Math.floor(t/12),M=((t%12)+12)%12;if(dnOf(Y,M,1)>to)break;if(d<=dim(Y,M)){const o=dnOf(Y,M,d);if(o>until)break;push(o)}}}
 else push(s);
 return out}
const sortO=(a,b)=>(a.s-b.s)||((b.e-b.s)-(a.e-a.s))||((a.ev.allDay===false)-(b.ev.allDay===false))||String(a.ev.t1||'').localeCompare(String(b.ev.t1||''))||String(a.ev.title||'').localeCompare(String(b.ev.title||''));
const range=(from,to)=>S.events.filter(visible).flatMap(ev=>occ(ev,from,to)).sort(sortO);
const timeTxt=ev=>ev.allDay===false&&ev.t1?(ev.t1+(ev.t2?'–'+ev.t2:'')):T().allDay;

/* ---------- personal alerts ---------- */
const BELL=`<svg class="bell" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" fill="currentColor"/></svg>`;
const alertOf=ev=>{const a=S.alerts[ev.id];return typeof a==='number'&&isFinite(a)?a:null};
const bellFor=ev=>alertOf(ev)!==null?`<span title="${T().alertOn}">${BELL}</span>`:'';
const startMin=(ev,dn)=>{let m=0;if(ev.allDay===false&&/^\d\d:\d\d$/.test(ev.t1||'')){const[h,mi]=ev.t1.split(':').map(Number);m=h*60+mi}return dn*1440+m};
const zgNowMin=()=>{const z=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Zagreb',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const g=k=>+z.find(x=>x.type===k).value;return todayDn()*1440+g('hour')*60+g('minute')};
function dueAlerts(){const now=zgNowMin(),td=todayDn();const out=[];
 for(const ev of S.events){const a=alertOf(ev);if(a===null)continue;for(const o of occ(ev,td-1,td+8)){const st=startMin(ev,o.s);const fire=st+a;const lim=ev.allDay===false&&ev.t1?st:(o.e+1)*1440;const key=ev.id+'@'+o.s;
  if(fire<=now&&now<lim&&!S.dis.has(key))out.push({ev,o,key})}}
 for(const tk of S.tasks){const a=tAlertOf(tk);if(a===null||tk.done||kindOf(tk)==='none'||!tk.due)continue;const due=fromIso(tk.due);const key='T'+tk.id;if(due*1440+a<=now&&!S.dis.has(key))out.push({tk,key,sort:due*1440})}
 return out.sort((x,y)=>(x.sort??startMin(x.ev,x.o.s))-(y.sort??startMin(y.ev,y.o.s)))}
function remBox(){const t=T(),el=$('rem');const list=dueAlerts();el.hidden=!list.length;if(!list.length){el.innerHTML='';return}
 el.innerHTML=`<h3>${BELL}${t.remT}</h3>`+list.map(r=>r.tk?`<div class="ritem"><span class="dot" style="background:${CM[r.tk.cat]?okHex(catOf(r.tk.cat).color):'var(--ink)'};border-radius:3px"></span><button type="button" class="o" data-task="${esc(r.tk.id)}"><b>${esc(r.tk.title||'—')}</b><br><span class="hint">${esc(dueLabel(r.tk))}</span></button><button type="button" class="x" data-dis="${esc(r.key)}" aria-label="${t.remX}">×</button></div>`:`<div class="ritem"><span class="dot" style="background:${okHex(catOf(r.ev.cat).color)}"></span><button type="button" class="o" data-id="${esc(r.ev.id)}"><b>${esc(r.ev.title||'—')}</b><br><span class="hint">${esc(fLong(r.o.s)+' · '+timeTxt(r.ev))}</span></button><button type="button" class="x" data-dis="${esc(r.key)}" aria-label="${t.remX}">×</button></div>`).join('')}
async function setAlert(id,val){if(!sb||!S.me)return;const had=S.alerts[id];if((val??null)===(had??null))return;
 if(val===null||val===undefined){delete S.alerts[id];const{error}=await sb.from('alerts').delete().eq('event_id',id).eq('user_id',S.me);if(error)throw error}
 else{S.alerts[id]=val;const{error}=await sb.from('alerts').upsert({user_id:S.me,event_id:id,minutes:val});if(error)throw error}
 cache.save()}
const taskAlertOpts=(k,cur)=>{if(k==='week'){const list=T().alW;const has=list.some(([v])=>v===cur);return list.map(([v,l])=>`<option value="${v===null?'':v}"${(v===cur||(!has&&v===null))?' selected':''}>${l}</option>`).join('')}return alertOpts(true,cur)};
const alertOpts=(allDay,cur)=>{const list=allDay?T().alA:T().alT;const has=list.some(([v])=>v===cur);return list.map(([v,l])=>`<option value="${v===null?'':v}"${(v===cur||(!has&&v===null))?' selected':''}>${l}</option>`).join('')};

/* ---------- chrome ---------- */
function chrome(){const t=T();document.documentElement.lang=lang;
 $('appT').textContent=t.app;$('appS').textContent=t.sub;
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)));
 $('tMonth').textContent=t.month;$('tYear').textContent=t.year;$('tAgenda').textContent=t.agenda;$('tWeek').textContent=t.tWeek;$('vWeek').hidden=S.view!=='week';$('wPrev').setAttribute('aria-label',t.prevW);$('wNext').setAttribute('aria-label',t.nextW);$('wToday').textContent=t.today;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===S.view)));
 $('vMonth').hidden=S.view!=='month';$('vYear').hidden=S.view!=='year';$('vAgenda').hidden=S.view!=='agenda';
 $('mPrev').setAttribute('aria-label',t.prev);$('mNext').setAttribute('aria-label',t.next);$('yPrev').setAttribute('aria-label',t.prevY);$('yNext').setAttribute('aria-label',t.nextY);
 $('mToday').textContent=t.today;$('yToday').textContent=t.today;$('fab').setAttribute('aria-label',t.add);$('fab').hidden=!canWrite();
 $('expBtn').setAttribute('aria-label',t.exp);$('expBtn').title=t.exp;$('legend').setAttribute('aria-label',t.legend);
 $('dow').innerHTML=t.dowS.map(d=>`<span>${d}</span>`).join('');
 const n=WED_DN-todayDn();$('cdN').textContent=n>0?n:n===0?'♥':-n;$('cdT').textContent=n>0?t.cd(n):n===0?t.cdToday:t.cdAfter(-n);$('cd').title=t.cdTitle;$('cd').setAttribute('aria-label',(n>0?n+' ':'')+$('cdT').textContent+'. '+t.cdTitle);
 remBox();const b=$('banner');const msg=!S.online?t.offline:S.note==='timeout'?t.timeout+(S.err?' ('+S.err+')':''):'';b.textContent=msg;b.hidden=!msg;
 legend()}
function legend(){const t=T();
 $('legend').innerHTML=CATS.map(c=>`<button type="button" class="chip" data-cat="${esc(c.id)}" aria-pressed="${!S.hidden.has(c.id)}"><span class="dot" style="background:${okHex(c.color)}"></span>${esc(cname(c))}</button>`).join('')
 +`<button type="button" class="chip" data-cat="_hol" aria-pressed="${!S.hidden.has('_hol')}"><span class="hdot"></span>${t.hol}</button>`
 +(canWrite()?`<button type="button" class="chip tool" id="catsBtn">${t.editCats}</button>`:'')}

/* ---------- tasks ---------- */
const CHECK=`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const taskVisible=tk=>!S.hidden.has(CM[tk.cat]?tk.cat:'_none');
const prioOf=tk=>[1,2,3].includes(tk.priority)?tk.priority:2;
const kindOf=tk=>['day','week','none'].includes(tk.dueKind)?tk.dueKind:'day';
const curWeek=()=>{const td=todayDn();return td-wd(td)};
const weekOfTask=tk=>{const w=fromIso(tk.due);return tk.done?w:Math.max(w,curWeek())};
const isLate=tk=>kindOf(tk)==='day'&&!tk.done&&fromIso(tk.due)<todayDn();
const showDay=tk=>isLate(tk)?todayDn():fromIso(tk.due);
const tasksOn=dn=>S.tasks.filter(tk=>kindOf(tk)==='day'&&showDay(tk)===dn&&taskVisible(tk)).sort((a,b)=>(a.done-b.done)||(isLate(b)-isLate(a))||(isLate(a)&&isLate(b)?a.due.localeCompare(b.due):0)||(prioOf(b)-prioOf(a))||String(a.title).localeCompare(String(b.title)));
const lateTasks=()=>{const td=todayDn();return S.tasks.filter(tk=>kindOf(tk)==='day'&&!tk.done&&fromIso(tk.due)<td&&taskVisible(tk)).sort((a,b)=>a.due.localeCompare(b.due))};
const memberList=()=>Object.entries(MEMBERS).sort((a,b)=>(b[1]==='Toni')-(a[1]==='Toni')||a[1].localeCompare(b[1]));
const ownerLabel=o=>o?(MEMBERS[o]||T().someone):T().who.both;
const tAlertOf=tk=>{const a=S.talerts[tk.id];return typeof a==='number'&&isFinite(a)?a:null};
const weekTasks=ws=>S.tasks.filter(tk=>kindOf(tk)==='week'&&taskVisible(tk)&&weekOfTask(tk)===ws).sort((a,b)=>(a.done-b.done)||(prioOf(b)-prioOf(a))||String(a.title).localeCompare(String(b.title)));
const airTasks=()=>S.tasks.filter(tk=>kindOf(tk)==='none'&&taskVisible(tk));
const dueLabel=tk=>{const t=T(),k=kindOf(tk);return k==='none'?t.noDue:k==='week'?t.dueWeekTxt(fromIso(tk.due)):t.dueTxt(fromIso(tk.due))};
function taskRow(tk,showDue){const t=T(),c=CM[tk.cat]?catOf(tk.cat):null,td=todayDn(),late=isLate(tk);
 const k=kindOf(tk),moved=k==='week'&&!tk.done&&fromIso(tk.due)<weekOfTask(tk);
 const sub=[showDue||late?dueLabel(tk):'',moved?t.moved(fromIso(tk.due)):'',ownerLabel(tk.owner),c?cname(c):''].filter(Boolean).join(' · ');const p=prioOf(tk);
 const pills=(late?`<span class="pr od">${esc(t.od(td-fromIso(tk.due)))}</span>`:'')+(tk.done?'':`<span class="pr p${p}">${esc(t.prio[p])}</span>`);
 return`<div class="task${tk.done?' done':''}${late?' late':''}"><button type="button" class="chk" data-done="${esc(tk.id)}" aria-pressed="${!!tk.done}" aria-label="${esc((tk.done?t.markUndo:t.markDone)+': '+(tk.title||''))}"${canWrite()?'':' disabled'}><i style="--cc:${c?okHex(c.color):'var(--ink)'}">${CHECK}</i></button><button type="button" class="tb" data-task="${esc(tk.id)}"><span class="t">${esc(tk.title||'—')}${tAlertOf(tk)!==null?`<span title="${t.alertOn}">${BELL}</span>`:''}</span><span class="s">${pills}${esc(sub)}</span></button></div>`}
async function toggleDone(id){const tk=S.tasks.find(x=>x.id===id);if(!tk)return;if(!canWrite())return toast(T().offline);const done=!tk.done;
 tk.done=done;tk.doneAt=done?Date.now():0;tk.doneBy=done?S.me:null;render();if(done)toast(T().tDone);
 const{error}=await sb.from('tasks').update({done,done_at:done?new Date().toISOString():null,done_by:done?S.me:null}).eq('id',id);
 if(error){tk.done=!done;render();toast(errMsg(error))}else cache.save();if($('inAirList'))openInAir(true)}
function week(anim){const t=T(),ws=S.wk,td=todayDn();$('wTitle').textContent=fDM(ws)+' – '+fD(ws+6);let h='';
 const na=airTasks().filter(tk=>!tk.done).length;
 h+=`<button type="button" class="inair" id="inAirBtn"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.5 4.5 0 0 0 7 18z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${t.inAir}</span><b>${na}</b></button>`;
 const wl=weekTasks(ws);
 h+=`<div class="wday wkbox"><h3>${t.wkBox} <small>${fDM(ws)} – ${fDM(ws+6)}</small>${canWrite()?`<button type="button" class="wadd" data-addweek="${ws}">+ ${t.addTask}</button>`:''}</h3>${wl.map(tk=>taskRow(tk,false)).join('')}</div>`;
 const evs=range(ws,ws+6);
 for(let d=ws;d<=ws+6;d++){const list=tasksOn(d);const ne=evs.filter(o=>o.s<=d&&o.e>=d).length;const hol=!S.hidden.has('_hol')&&holOf(d);
  h+=`<div class="wday${d===td?' today':''}"><h3>${esc(cap(t.dowL[wd(d)]))} <small>${fDM(d)}</small>${canWrite()?`<button type="button" class="wadd" data-addtask="${d}">+ ${t.addTask}</button>`:''}</h3>`
   +((ne||hol)?`<div class="wev">${esc([hol||'',ne?t.dayOf(ne):''].filter(Boolean).join(' · '))}</div>`:'')
   +list.map(tk=>taskRow(tk,false)).join('')+`</div>`}
 if(!S.loaded&&!S.note)h=`<p class="empty">${t.loading}</p>`+h;
 const w=$('week');w.innerHTML=h;if(anim){w.classList.remove('slide-l','slide-r');void w.offsetWidth;w.classList.add(anim)}}
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
async function setTaskAlert(id,val){if(!sb||!S.me)return;const had=S.talerts[id];if((val??null)===(had??null))return;
 if(val===null||val===undefined){delete S.talerts[id];const{error}=await sb.from('task_alerts').delete().eq('task_id',id).eq('user_id',S.me);if(error)throw error}
 else{S.talerts[id]=val;const{error}=await sb.from('task_alerts').upsert({user_id:S.me,task_id:id,minutes:val});if(error)throw error}
 cache.save()}
function openInAir(keep){const t=T();const open=airTasks().filter(tk=>!tk.done).sort((a,b)=>(prioOf(b)-prioOf(a))||((a.createdAt||0)-(b.createdAt||0)));
 const done=airTasks().filter(tk=>tk.done).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)).slice(0,10);
 const html=`<div class="sh"><button type="button" data-close>${t.close}</button><h3>${t.inAirT}</h3></div><div class="sb" id="inAirList">
  <p class="hint" style="margin:0">${t.inAirHint}</p>
  <div class="wday">${open.length?open.map(tk=>taskRow(tk,false)).join(''):`<p class="empty">${t.inAirEmpty}</p>`}</div>
  ${canWrite()?`<button type="button" class="btn alt" data-addair="1">+ ${t.addInAir}</button>`:''}
  ${done.length?`<div class="wday tasks"><h4>${t.doneList}</h4>${done.map(tk=>taskRow(tk,false)).join('')}</div>`:''}</div>`;
 if(keep&&!$('ov').hidden){$('sheet').innerHTML=html}else openSheet(html,true);
 $('sheet').onclick=e=>{if(e.target.closest('[data-close]'))return closeSheet();if(e.target.closest('[data-addair]'))return openTask(null,null,'none');taskClicks(e)}}
function openTask(id,preDn,preKind){const t=T();const tk=id?S.tasks.find(x=>x.id===id):null;if(id&&!tk)return;$('sheet').onclick=null;
 const d=tk||{title:'',dueKind:preKind||'day',due:preKind==='none'?'':iso(preDn??todayDn()),owner:S.me,cat:'_none',notes:'',priority:2};
 const k0=kindOf(d);const cw=curWeek();const dw0=d.due?fromIso(d.due)-wd(fromIso(d.due)):cw;
 const weekOpts=[...new Set([dw0<cw?dw0:null,...Array.from({length:53},(_,i)=>cw+7*i)].filter(x=>x!==null))].map(w=>`<option value="${iso(w)}"${w===(k0==='week'?dw0:(k0==='day'?dw0:cw))?' selected':''}>${fDM(w)} – ${fD(w+6)}${w===cw?' · '+t.thisWk:w===cw+7?' · '+t.nextWk:''}</option>`).join('');const ro=!canWrite();const dis=ro?' disabled':'';
 const catOpts=[{id:'_none',it:t.noCat,hr:t.noCat,color:null}].concat(CATS).map(c=>`<label><input type="radio" name="cat" value="${esc(c.id)}"${(c.id===(CM[d.cat]?d.cat:'_none'))?' checked':''}${dis}>${c.color?`<span class="dot" style="background:${okHex(c.color)}"></span>`:''}${esc(c.id==='_none'?t.noCat:cname(c))}</label>`).join('');
 const owners=memberList().map(([uid,n])=>[uid,n]).concat([['',t.who.both]]);
 const whoOpts=owners.map(([v,n])=>`<label><input type="radio" name="owner" value="${esc(v)}"${(d.owner||'')===v?' checked':''}${dis}>${esc(n)}</label>`).join('');
 openSheet(`<form id="tkf" novalidate>
 <div class="sh"><button type="button" data-close>${ro?t.close:t.cancel}</button><h3>${tk?(ro?esc(tk.title||''):t.editTask):t.newTask}</h3>${ro?'':`<button type="submit" class="pri">${t.save}</button>`}</div>
 <div class="sb f">
  ${tk?`<div class="meta" id="meta"></div>`:''}
  <div><label for="kT">${t.fTitle}</label><input type="text" id="kT" name="title" maxlength="140" value="${esc(d.title)}" autocomplete="off"${tk?'':' autofocus'}${dis}></div>
  <div><span class="flab">${t.fDueKind}</span><div class="segf">${['day','week','none'].map(v=>`<label><input type="radio" name="dk" value="${v}"${k0===v?' checked':''}${dis}>${t.dk[v]}</label>`).join('')}</div></div>
  <div id="kDayW"${k0==='day'?'':' hidden'}><label for="kD">${t.fDue}</label><input type="date" id="kD" name="due" value="${esc(k0==='day'?d.due:iso(Math.max(todayDn(),dw0)))}"${dis}></div>
  <div id="kWeekW"${k0==='week'?'':' hidden'}><label for="kW">${t.fWeekSel}</label><select id="kW" name="week"${dis}>${weekOpts}</select></div>
  <div><span class="flab">${t.fFor}</span><div class="segf">${whoOpts}</div><p class="hint" id="kWho"></p></div>
  <div><span class="flab">${t.fPrio}</span><div class="segf">${[1,2,3].map(v=>`<label><input type="radio" name="prio" value="${v}"${prioOf(d)===v?' checked':''}${dis}>${t.prio[v]}</label>`).join('')}</div></div>
  <div><span class="flab">${t.fCat}</span><div class="cats">${catOpts}</div></div>
  ${S.me&&sb?`<div id="kAlW"${k0==='none'?' hidden':''}><label for="kAl">${t.fAlert}</label><select id="kAl" name="alert"${dis}>${taskAlertOpts(k0,tk?tAlertOf(tk):null)}</select></div>`:''}
  <div><label for="kN">${t.fNotes}</label><textarea id="kN" name="notes" maxlength="4000"${dis}>${esc(d.notes||'')}</textarea></div>
  <p class="err" id="kErr" role="alert" hidden></p>
  ${tk&&!ro?`<button type="button" class="danger" id="kDel">${t.delTask}</button>`:''}
 </div></form>`,true);
 const f=$('tkf');const whoHint=()=>{const v=(f.querySelector('input[name=owner]:checked')||{}).value||'';$('kWho').textContent=v===''?t.forBoth:v===S.me?t.forMe:t.forOther(MEMBERS[v]||t.someone)};whoHint();
 f.addEventListener('change',e=>{if(e.target.name==='owner')whoHint();if(e.target.name==='dk'){const v=e.target.value;$('kDayW').hidden=v!=='day';$('kWeekW').hidden=v!=='week';const aw=$('kAlW');if(aw){aw.hidden=v==='none';f.elements.alert.innerHTML=taskAlertOpts(v,null)}}});
 f.addEventListener('submit',async e=>{e.preventDefault();if(ro)return;const err=$('kErr');const show=m=>{err.textContent=m;err.hidden=false};const E=f.elements;
  const ownerV=(f.querySelector('input[name=owner]:checked')||{}).value||'';
  const dk=(f.querySelector('input[name=dk]:checked')||{}).value||'day';
  const row={title:E.title.value.trim(),due_kind:dk,due:dk==='day'?E.due.value:dk==='week'?E.week.value:null,owner:ownerV||null,cat:(()=>{const v=(f.querySelector('input[name=cat]:checked')||{}).value;return v&&v!=='_none'?v:null})(),notes:E.notes.value.trim(),priority:Number((f.querySelector('input[name=prio]:checked')||{}).value||2)};
  if(!row.title)return show(t.eTitle);if(dk!=='none'&&isNaN(fromIso(row.due)))return show(t.fDue+'?');if(!canWrite())return show(t.offline);
  const alEl=E.alert;const alV=alEl?(dk==='none'||alEl.value===''?null:Number(alEl.value)):undefined;const btn=f.querySelector('[type=submit]');btn.disabled=true;
  try{let tid;if(tk){tid=tk.id;const{error}=await sb.from('tasks').update(row).eq('id',tk.id);if(error)throw error}
   else{tid=uuid();const{error}=await sb.from('tasks').insert({id:tid,...row});if(error)throw error}
   if(alV!==undefined&&(!row.owner||row.owner===S.me)){try{await setTaskAlert(tid,alV)}catch(x2){}}
   await loadTasks();if(dk==='none'){toast(t.saved);return openInAir()}const dd=Math.max(fromIso(row.due),todayDn());S.sel=dd;S.wk=dd-wd(dd);closeSheet();toast(t.saved);render()}
  catch(x){btn.disabled=false;show(errMsg(x))}});
 f.addEventListener('click',async e=>{if(e.target.closest('[data-close]'))return closeSheet();
  if(e.target.id==='kDel'){if(!await ask(t.delTaskQ,t.delTaskSub,t.delYes))return;
   try{if(!canWrite())throw{code:'offline'};const{error}=await sb.from('tasks').delete().eq('id',tk.id);if(error)throw error;delete S.talerts[tk.id];await loadTasks();closeSheet();toast(t.taskDel);render()}catch(x){toast(errMsg(x))}}});
 if(tk){const el=$('meta');const nm=x=>(x&&MEMBERS[x])||t.someone;const lines=[];
  if(tk.createdAt)lines.push(`${t.created} ${nm(tk.createdBy)} · ${fStamp(tk.createdAt)}`);
  if(tk.updatedAt&&(tk.updatedAt!==tk.createdAt||tk.updatedBy!==tk.createdBy))lines.push(`${t.updated} ${nm(tk.updatedBy)} · ${fStamp(tk.updatedAt)}`);
  if(tk.done&&tk.doneAt)lines.push(`${t.doneBy} ${nm(tk.doneBy)} · ${fStamp(tk.doneAt)}`);
  if(!lines.length)el.remove();else{el.textContent='';lines.forEach((l,i)=>{if(i)el.appendChild(document.createElement('br'));el.appendChild(document.createTextNode(l))})}}}

/* ---------- month view ---------- */
let lastWide=null;
function month(anim){const t=T(),y=S.y,m=S.m;$('mTitle').textContent=t.mt(m,y);
 const first=dnOf(y,m,1),last=dnOf(y,m+1,0),gs=first-wd(first),ge=last+(6-wd(last));const all=range(gs,ge);
 const wide=$('grid').clientWidth>=600;lastWide=wide;const maxL=wide?4:2,lane=wide?20:17,h=34+maxL*(lane+2)+(wide?22:12);
 const td=todayDn(),showHol=!S.hidden.has('_hol');let html='';
 for(let ws=gs;ws<=ge;ws+=7){const wo=all.filter(o=>o.e>=ws&&o.s<=ws+6);const occu=[];const bars=[];const extra=Array.from({length:7},()=>[]);
  for(const o of wo){const multi=o.e>o.s;if(!wide&&!multi){extra[o.s-ws].push(o);continue}
   const cs=Math.max(o.s,ws)-ws,ce=Math.min(o.e,ws+6)-ws;let L=0;for(;;L++){if(!occu[L])occu[L]=Array(7).fill(false);let free=true;for(let c=cs;c<=ce;c++)if(occu[L][c]){free=false;break}if(free)break}
   if(L<maxL){for(let c=cs;c<=ce;c++)occu[L][c]=true;bars.push({o,cs,ce,L})}else for(let c=cs;c<=ce;c++)extra[c].push(o)}
  let cells='';for(let i=0;i<7;i++){const d=ws+i,[,dm,dd]=parts(d);const hol=showHol&&holOf(d);const cnt=wo.filter(o=>o.s<=d&&o.e>=d).length;const ntk=tasksOn(d).filter(tk=>!tk.done).length;
   const cls=['day',dm!==m?'out':'',i===6?'sun':'',hol?'hol':'',d===td?'today':'',d===S.sel?'sel':'',d===WED_DN?'wed':''].join(' ');
   cells+=`<button type="button" class="${cls}" data-d="${d}" aria-label="${esc(fLong(d)+(hol?' · '+hol:'')+(cnt?' · '+t.dayOf(cnt):'')+(ntk?' · '+t.nTasks(ntk):''))}"${d===S.sel?' aria-current="date"':''}><span class="n">${dd}</span></button>`}
  let lay='';for(const b of bars){const c=catOf(b.o.ev.cat).color;lay+=`<div class="bar${b.o.s<ws?' cl':''}${b.o.e>ws+6?' cr':''}" style="grid-column:${b.cs+1}/${b.ce+2};grid-row:${b.L+1};background:${okHex(c)};color:${inkOn(c)}">${esc((b.o.ev.allDay===false&&b.o.ev.t1&&wide&&b.o.s>=ws?b.o.ev.t1+' ':'')+(b.o.ev.title||''))}</div>`}
  for(let i=0;i<7;i++){const x=extra[i];const tko=tasksOn(ws+i).filter(tk=>!tk.done),nt=tko.length,urg=tko.some(tk=>isLate(tk)||prioOf(tk)===3);if(!x.length&&!nt)continue;
   if(wide)lay+=`<div class="more" style="grid-column:${i+1};grid-row:${maxL+1}">${x.length?'+'+x.length:''}${x.length&&nt?' · ':''}${nt?(urg?'❗':'☐ ')+nt:''}</div>`;
   else lay+=`<div class="dots" style="grid-column:${i+1};grid-row:${maxL+1}">${x.slice(0,nt?2:3).map(o=>`<i style="background:${okHex(catOf(o.ev.cat).color)}"></i>`).join('')}${x.length>(nt?2:3)?'+':''}${nt?`<i class="sq${urg?' u':''}"></i>`:''}</div>`}
  html+=`<div class="wk" style="--h:${h}px;--lane:${lane}px"><div class="cells">${cells}</div><div class="lay">${lay}</div></div>`}
 const g=$('grid');g.innerHTML=html;if(anim){$('cal').classList.remove('slide-l','slide-r');void $('cal').offsetWidth;$('cal').classList.add(anim)}
 dayPanel()}
function evRow(o,dn){const ev=o.ev,c=catOf(ev.cat),t=T();const span=o.e>o.s?` · ${fDM(o.s)} → ${fDM(o.e)}`:'';
 const sub=[timeTxt(ev)+span,ev.place].filter(Boolean).join(' · ');
 return`<button type="button" class="ev" data-id="${esc(ev.id)}"><span class="dot" style="background:${okHex(c.color)}"></span><span><span class="t">${esc(ev.title||'—')}</span>${bellFor(ev)}<br><span class="s">${esc(sub)}</span></span>${ev.who&&t.whoS[ev.who]?`<span class="who">${t.whoS[ev.who]}</span>`:''}</button>`}
function dayPanel(){const t=T(),d=S.sel,p=$('dayPanel');const hol=!S.hidden.has('_hol')&&holOf(d);const list=range(d,d);
 let h=`<h3>${esc(fLong(d))}</h3>`;if(hol)h+=`<div class="hline"><span class="hdot"></span>${esc(hol)}</div>`;
 if(d===WED_DN)h+=`<div class="hline" style="color:var(--pink)">♥ ${esc(t.wedding)}</div>`;
 if(!S.loaded&&!S.note)h+=`<div class="empty">${t.loading}</div>`;else if(!list.length)h+=`<div class="empty">${t.noEv}</div>`;
 h+=list.map(o=>evRow(o,d)).join('');const tl=tasksOn(d);if(tl.length)h+=`<div class="tasks"><h4>${t.todo}</h4>${tl.map(tk=>taskRow(tk,false)).join('')}</div>`;
 if(canWrite())h+=`<div class="adds"><button type="button" class="addday" data-add="${d}">+ ${t.addEv}</button><button type="button" class="addday" data-addtask="${d}">+ ${t.addTask}</button></div>`;p.innerHTML=h}

/* ---------- year view ---------- */
function year(anim){const t=T(),y=S.yy;$('yTitle').textContent=t.yt(y);const a=dnOf(y,0,1),b=dnOf(y,11,31);const os=range(a,b);const per=new Map();
 for(const o of os)for(let d=Math.max(o.s,a);d<=Math.min(o.e,b);d++){const c=catOf(o.ev.cat);const arr=per.get(d)||[];if(!arr.some(x=>x.id===c.id))arr.push(c);per.set(d,arr)}
 const td=todayDn(),showHol=!S.hidden.has('_hol');let h='';
 for(let m=0;m<12;m++){const f=dnOf(y,m,1),n=dim(y,m);let cells='';for(let i=0;i<wd(f);i++)cells+='<span class="md x"></span>';
  for(let d=f;d<f+n;d++){const cs=(per.get(d)||[]).sort((p,q)=>p.order-q.order).slice(0,3);let bg='';
   if(cs.length===1)bg=okHex(cs[0].color);else if(cs.length===2)bg=`linear-gradient(135deg,${okHex(cs[0].color)} 50%,${okHex(cs[1].color)} 50%)`;else if(cs.length===3)bg=`linear-gradient(135deg,${okHex(cs[0].color)} 34%,${okHex(cs[1].color)} 34% 66%,${okHex(cs[2].color)} 66%)`;
   const cls=['md',cs.length?'c':'',showHol&&holOf(d)?'hol':'',d===td?'today':'',d===WED_DN?'wed':''].join(' ');
   cells+=`<span class="${cls}"${bg?` style="background:${bg}"`:''}>${parts(d)[2]}</span>`}
  const cur=y===parts(td)[0]&&m===parts(td)[1];
  h+=`<button type="button" class="mini${cur?' cur':''}" data-m="${m}" aria-label="${esc(t.mt(m,y))}"><h4>${t.months[m]}</h4><div class="mg" aria-hidden="true">${cells}</div></button>`}
 $('years').innerHTML=h;$('yLeg').textContent=t.yLeg;if(anim){const e=$('years');e.classList.remove('slide-l','slide-r');void e.offsetWidth;e.classList.add(anim)}}

/* ---------- agenda ---------- */
function agenda(){const t=T(),td=todayDn(),w0=td-wd(td),end=w0+26*7-1;const os=range(td,end);const groups=new Map();
 const add=(w,item)=>{if(!groups.has(w))groups.set(w,[]);groups.get(w).push(item)};
 for(const o of os){const s=Math.max(o.s,td);add(s-wd(s),{d:s,o})}
 if(!S.hidden.has('_hol'))for(let d=td;d<=end;d++){const h=holOf(d);if(h)add(d-wd(d),{d,hol:h})}
 const ws=[...groups.keys()].sort((a,b)=>a-b);
 if(!S.loaded&&!S.note){$('agenda').innerHTML=`<p class="empty">${t.loading}</p>`;return}
 if(!ws.length){$('agenda').innerHTML=`<p class="empty" style="padding:20px 4px">${t.agEmpty}</p>`;return}
 $('agenda').innerHTML=ws.map(w=>{const items=groups.get(w).sort((a,b)=>(a.d-b.d)||(a.hol?-1:b.hol?1:sortO(a.o,b.o)));
  const lab=w===w0?t.thisW:w===w0+7?t.nextW:t.week;
  return`<div class="wkh"><b>${lab}</b> · ${fDM(w)} – ${fD(w+6)}</div><div class="agl">${items.map(it=>{const[,,dd]=parts(it.d);const dcol=`<span class="dd"><b>${dd}</b><small>${t.dowS[wd(it.d)]}</small></span>`;
   if(it.hol)return`<div class="ev holrow">${dcol}<span class="hdot" style="margin-top:4px"></span><span class="t">${esc(it.hol)}</span></div>`;
   const ev=it.o.ev,c=catOf(ev.cat);const span=it.o.e>it.o.s?(it.o.s<it.d?`← ${fDM(it.o.s)} `:'')+`→ ${fDM(it.o.e)}`:'';
   const sub=[timeTxt(ev),span,ev.place].filter(Boolean).join(' · ');
   return`<button type="button" class="ev" data-id="${esc(ev.id)}">${dcol}<span class="dot" style="background:${okHex(c.color)}"></span><span><span class="t">${esc(ev.title||'—')}</span>${bellFor(ev)}<br><span class="s">${esc(sub)}</span></span>${ev.who&&t.whoS[ev.who]?`<span class="who">${t.whoS[ev.who]}</span>`:''}</button>`}).join('')}</div>`}).join('')}

function render(anim){CATS=cats();CM=catMap();chrome();if(S.view==='month')month(anim);else if(S.view==='year')year(anim);else if(S.view==='week')week(anim);else agenda()}

/* ---------- overlays ---------- */
let lastFocus=null;
function openSheet(html,full){lastFocus=document.activeElement;$('sheet').innerHTML=html;const o=$('ov');o.classList.toggle('full',!!full);o.hidden=false;document.body.style.overflow='hidden';setTimeout(()=>{const f=$('sheet').querySelector('[autofocus]')||$('sheet').querySelector('button');f&&f.focus()},30)}
function closeSheet(){$('ov').hidden=true;$('sheet').innerHTML='';document.body.style.overflow='';lastFocus&&lastFocus.focus&&lastFocus.focus()}
function ask(title,sub,yes){return new Promise(res=>{const t=T();$('cf').innerHTML=`<h3>${esc(title)}</h3><p>${esc(sub)}</p><div class="row2"><button type="button" class="btn alt" data-r="0">${t.cancel}</button><button type="button" class="btn" style="background:var(--hol)" data-r="1">${esc(yes)}</button></div>`;
 const o=$('cfOv');o.hidden=false;const done=v=>{o.hidden=true;o.onclick=null;res(v)};o.onclick=e=>{const b=e.target.closest('[data-r]');if(b)done(b.dataset.r==='1');else if(e.target===o)done(false)};setTimeout(()=>o.querySelector('[data-r="0"]').focus(),30)})}
const errMsg=e=>e&&e.code==='offline'?T().offline:T().saveErr;

/* ---------- event form ---------- */
function openEvent(id,preDn){const t=T();const ev=id?S.events.find(e=>e.id===id):null;if(id&&!ev)return;
 const d=ev||{title:'',cat:(CATS.find(c=>!S.hidden.has(c.id))||CATS[0]||NONE).id,start:iso(preDn??S.sel),end:iso(preDn??S.sel),allDay:true,t1:'',t2:'',place:'',notes:'',who:'both',rep:'none',until:''};
 const ro=!canWrite();const dis=ro?' disabled':'';
 const catOpts=CATS.concat(ev&&!CM[ev.cat]?[NONE]:[]).map(c=>`<label><input type="radio" name="cat" value="${esc(c.id)}"${(d.cat===c.id||(!CM[d.cat]&&c.id==='_none'))?' checked':''}${dis}><span class="dot" style="background:${okHex(c.color)}"></span>${esc(cname(c))}</label>`).join('');
 const whoOpts=['toni','daniela','both'].map(w=>`<label><input type="radio" name="who" value="${w}"${(d.who||'both')===w?' checked':''}${dis}>${t.who[w]}</label>`).join('');
 const repOpts=['none','weekly','monthly','yearly'].map(r=>`<option value="${r}"${(d.rep||'none')===r?' selected':''}>${t.rep[r]}</option>`).join('');
 openSheet(`<form id="evf" novalidate>
 <div class="sh"><button type="button" data-close>${ro?t.close:t.cancel}</button><h3>${ev?(ro?esc(ev.title||''):t.editEv):t.newEv}</h3>${ro?'':`<button type="submit" class="pri">${t.save}</button>`}</div>
 <div class="sb f">
  ${ev?`<div class="meta" id="meta"></div>`:''}
  <div><label for="fT">${t.fTitle}</label><input type="text" id="fT" name="title" maxlength="140" value="${esc(d.title)}" autocomplete="off"${ev?'':' autofocus'}${dis}></div>
  <div><span class="flab">${t.fCat}</span><div class="cats">${catOpts}</div></div>
  <div class="row2"><div><label for="fS">${t.fStart}</label><input type="date" id="fS" name="start" value="${esc(d.start)}"${dis}></div><div><label for="fE">${t.fEnd}</label><input type="date" id="fE" name="end" value="${esc(d.end||d.start)}"${dis}></div></div>
  <label class="sw" for="fA">${t.allDay}<input type="checkbox" id="fA" name="allDay"${d.allDay!==false?' checked':''}${dis}></label>
  <div class="row2" id="times"${d.allDay!==false?' hidden':''}><div><label for="f1">${t.fFrom}</label><input type="time" id="f1" name="t1" value="${esc(d.t1||'')}"${dis}></div><div><label for="f2">${t.fTo}</label><input type="time" id="f2" name="t2" value="${esc(d.t2||'')}"${dis}></div></div>
  <div><label for="fP">${t.fPlace}</label><input type="text" id="fP" name="place" maxlength="140" value="${esc(d.place||'')}"${dis}></div>
  <div><span class="flab">${t.fWho}</span><div class="segf">${whoOpts}</div></div>
  <div><label for="fR">${t.fRep}</label><select id="fR" name="rep"${dis}>${repOpts}</select></div>
  <div id="untilW"${(d.rep||'none')==='none'?' hidden':''}><label for="fU">${t.fUntil}</label><input type="date" id="fU" name="until" value="${esc(d.until||'')}"${dis}>${ev&&ev.rep&&ev.rep!=='none'?`<p class="hint">${t.repNote}</p>`:''}</div>
  ${S.me&&sb?`<div><label for="fAl">${t.fAlert}</label><select id="fAl" name="alert"${dis}>${alertOpts(d.allDay!==false,ev?alertOf(ev):null)}</select><p class="hint">${t.alertHint}</p></div>`:''}
  <div><label for="fN">${t.fNotes}</label><textarea id="fN" name="notes" maxlength="4000"${dis}>${esc(d.notes||'')}</textarea></div>
  <p class="err" id="fErr" role="alert" hidden></p>
  ${ev&&!ro?`<button type="button" class="danger" id="delB">${t.del}</button>`:''}
 </div></form>`,true);
 const f=$('evf');
 f.addEventListener('change',e=>{if(e.target.name==='allDay'){$('times').hidden=e.target.checked;const al=f.elements.alert;if(al)al.innerHTML=alertOpts(e.target.checked,null)}if(e.target.name==='rep')$('untilW').hidden=e.target.value==='none';
  if(e.target.name==='start'){const s=fromIso(f.elements.start.value),en=fromIso(f.elements.end.value);if(!isNaN(s)&&(isNaN(en)||en<s))f.elements.end.value=f.elements.start.value}});
 f.addEventListener('submit',async e=>{e.preventDefault();if(ro)return;const err=$('fErr');const show=m=>{err.textContent=m;err.hidden=false};
  const E=f.elements;const data={title:E.title.value.trim(),cat:(f.querySelector('input[name=cat]:checked')||{}).value||'_none',start:E.start.value,end:E.end.value||E.start.value,allDay:E.allDay.checked,
   t1:E.allDay.checked?'':E.t1.value,t2:E.allDay.checked?'':E.t2.value,place:E.place.value.trim(),notes:E.notes.value.trim(),who:(f.querySelector('input[name=who]:checked')||{}).value||'both',rep:E.rep.value,until:E.rep.value==='none'?'':E.until.value};
  if(!data.title)return show(t.eTitle);if(isNaN(fromIso(data.start)))return show(t.fStart+'?');if(fromIso(data.end)<fromIso(data.start))return show(t.eEnd);
  if(!data.allDay&&data.t1&&data.t2&&data.start===data.end&&data.t2<data.t1)return show(t.eTime);
  if(!canWrite())return show(t.offline);const btn=f.querySelector('[type=submit]');btn.disabled=true;
  const alEl=E.alert;const alV=alEl?(alEl.value===''?null:Number(alEl.value)):undefined;
  try{let id;const row=toRow(data);
   if(ev){id=ev.id;const{error}=await sb.from('events').update(row).eq('id',ev.id);if(error)throw error}
   else{const{data:ins,error}=await sb.from('events').insert(row).select('id').single();if(error)throw error;id=ins.id}
   await loadEvents();
   if(alV!==undefined){try{await setAlert(id,alV)}catch(x2){}}
   S.sel=fromIso(data.start);const[yy,mm]=parts(S.sel);S.y=yy;S.m=mm;closeSheet();toast(t.saved);render()}
  catch(x){btn.disabled=false;show(errMsg(x))}});
 f.addEventListener('click',async e=>{if(e.target.closest('[data-close]'))return closeSheet();
  if(e.target.id==='delB'){const ok=await ask(t.delQ,ev.rep&&ev.rep!=='none'?t.delRep:t.delSub,t.delYes);if(!ok)return;
   try{if(!canWrite())throw{code:'offline'};const{error}=await sb.from('events').delete().eq('id',ev.id);if(error)throw error;delete S.alerts[ev.id];await loadEvents();closeSheet();toast(t.deleted);render()}catch(x){toast(errMsg(x))}}});
 if(ev)fillMeta(ev)}
async function fillMeta(ev){const t=T(),el=$('meta');if(!el)return;const ids=[ev.createdBy,ev.updatedBy].filter(x=>typeof x==='string');const nm=id=>(id&&MEMBERS[id])||t.someone;
 const lines=[];if(ev.createdAt)lines.push(`${t.created} ${nm(ev.createdBy)} · ${fStamp(ev.createdAt)}`);
 if(ev.updatedAt&&(ev.updatedAt!==ev.createdAt||ev.updatedBy!==ev.createdBy))lines.push(`${t.updated} ${nm(ev.updatedBy)} · ${fStamp(ev.updatedAt)}`);
 if(!lines.length){el.remove();return}el.textContent='';lines.forEach((l,i)=>{if(i)el.appendChild(document.createElement('br'));el.appendChild(document.createTextNode(l))})}

/* ---------- categories manager ---------- */
function openCats(){const t=T();
 const rows=CATS.map(c=>{const near=CATS.find(o=>o.id!==c.id&&dE(o.color,c.color)<18);
  return`<div class="crow" data-id="${esc(c.id)}"><input type="color" value="${okHex(c.color)}" aria-label="${esc(cname(c))}"><input type="text" class="itn" value="${esc(c.it)}" placeholder="${t.catIt}" aria-label="${t.catIt}" maxlength="40"><input type="text" class="hrn" value="${esc(c.hr)}" placeholder="${t.catHr}" aria-label="${t.catHr}" maxlength="40"><button type="button" class="x" aria-label="${t.catDelQ}">×</button>${near?`<div class="warn">${esc(t.similar(cname(near)))}</div>`:''}</div>`}).join('');
 openSheet(`<div class="sh"><button type="button" data-close>${t.close}</button><h3>${t.catsT}</h3></div><div class="sb"><p class="hint" style="margin:0">${t.catHint}</p>${rows}<button type="button" class="btn alt" id="catAdd">+ ${t.catNew}</button></div>`,true);
 const sh=$('sheet');
 sh.onclick=async e=>{if(e.target.closest('[data-close]'))return closeSheet();const t=T();
  if(e.target.id==='catAdd'){if(!canWrite())return toast(t.offline);const used=CATS.map(c=>c.color);const pal=['#3D8B8B','#C2185B','#6D8F2E','#5B6CC2','#B8862B','#7A5C99','#D0623B','#2B7FA3'];const col=pal.find(p=>used.every(u=>dE(u,p)>20))||'#607D8B';
   const id='c'+Date.now().toString(36);try{await saveCat(id,{it:L.it.newCat,hr:L.hr.newCat,color:col,order:Math.max(...CATS.map(c=>c.order),0)+1});S.dbCats[id]={it:L.it.newCat,hr:L.hr.newCat,color:col,order:Math.max(...CATS.map(c=>c.order),0)+1};render();openCats()}catch(x){toast(errMsg(x))}return}
  const x=e.target.closest('.x');if(x){const id=x.closest('.crow').dataset.id;const n=S.events.filter(ev=>ev.cat===id).length;const c=CM[id];
   if(!await ask(t.catDelQ+' «'+cname(c)+'»',t.catDelSub(n),t.delYes))return;try{if(!canWrite())throw{code:'offline'};await saveCat(id,{...c,deleted:true});S.dbCats[id]={...c,deleted:true};render();openCats()}catch(x2){toast(errMsg(x2))}}};
 sh.onchange=async e=>{const row=e.target.closest('.crow');if(!row||!canWrite())return;const id=row.dataset.id,c=CM[id];if(!c)return;
  const next={it:row.querySelector('.itn').value.trim()||c.it,hr:row.querySelector('.hrn').value.trim()||c.hr,color:okHex(row.querySelector('input[type=color]').value),order:c.order};
  try{await saveCat(id,next);S.dbCats[id]=next;render();if(e.target.type==='color')openCats()}catch(x){toast(errMsg(x))}}}

/* ---------- push notifications ---------- */
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
let NP={morning:true,partner_events:true,assigned_tasks:true,lang:null};
const b64uToBytes=s=>{const t=s.replace(/-/g,'+').replace(/_/g,'/');const p=t+'='.repeat((4-t.length%4)%4);return Uint8Array.from(atob(p),c=>c.charCodeAt(0))};
async function currentSub(){if(!pushOK())return null;try{const reg=await navigator.serviceWorker.getRegistration();return reg?await reg.pushManager.getSubscription():null}catch(e){return null}}
async function saveSub(sub){const j=sub.toJSON();const{error}=await sb.from('push_subscriptions').upsert({endpoint:j.endpoint,user_id:S.me,p256dh:j.keys.p256dh,auth:j.keys.auth,device:(navigator.userAgent||'').slice(0,120)});if(error)throw error}
async function loadPrefs(){try{const{data}=await sb.from('notify_prefs').select('*').eq('user_id',S.me).maybeSingle();if(data)NP={...NP,...data}}catch(e){}if(NP.lang!==lang)savePrefs({})}
async function savePrefs(ch){NP={...NP,...ch,lang};try{await sb.from('notify_prefs').upsert({user_id:S.me,lang,morning:NP.morning,partner_events:NP.partner_events,assigned_tasks:NP.assigned_tasks,updated_at:new Date().toISOString()})}catch(e){}}
async function syncPush(){if(!sb||!S.me||!S.online)return;const sub=await currentSub();if(sub&&Notification.permission==='granted'){try{await saveSub(sub)}catch(e){}}loadPrefs()}
async function enablePush(){const t=T();let step='0';
 if(!('Notification' in window))return t.nUnsup;
 const perm=await Notification.requestPermission();if(perm!=='granted')return t.nDenied;
 try{const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  step='1';
  if(!sub){const C=window.NAS_PLAN_CONFIG;let r,j={};
   try{r=await fetch(C.url+'/functions/v1/send-reminders?key=1',{headers:{apikey:C.key}});j=await r.json().catch(()=>({}))}catch(x){throw new Error('1 · rete: '+(x.message||x))}
   if(!r.ok||!j.publicKey)throw new Error('1 · funzione '+r.status+(j.error?': '+j.error:j.message?': '+j.message:j.msg?': '+j.msg:''));
   step='2';sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uToBytes(j.publicKey)})}
  step='3';await saveSub(sub);await savePrefs({});return ''}catch(e){const m=String(e&&e.message||e);return t.nErr+' ('+(/^\d ·/.test(m)?m:step+' · '+(e&&e.name&&e.name!=='Error'?e.name+': ':'')+m)+')'}}
async function disablePush(){const sub=await currentSub();if(!sub)return;const ep=sub.endpoint;try{await sub.unsubscribe()}catch(e){}try{await sb.from('push_subscriptions').delete().eq('endpoint',ep)}catch(e){}}
async function pushPanel(){const t=T(),el=$('nBox');if(!el)return;
 if(isIOS&&!standalone()){el.innerHTML=`<h4>${t.nT}</h4><p class="meta">${t.nIOS}</p>`;return}
 if(!pushOK()){el.innerHTML=`<h4>${t.nT}</h4><p class="hint">${t.nUnsup}</p>`;return}
 const sub=await currentSub();const on=!!sub&&Notification.permission==='granted';const denied=Notification.permission==='denied';
 el.innerHTML=`<h4>${t.nT}</h4><p class="hint" id="nStatus">${denied?t.nDenied:on?t.nActive:t.nInactive}</p>
  <button type="button" class="btn${on?' alt':''}" id="nToggle">${on?t.nOff:t.nOn}</button>
  ${on?`<button type="button" class="btn alt" id="nTestB">${t.nTest}</button>
  <p class="flab" style="margin:6px 0 0">${t.nExtra}</p>
  <label class="sw">${t.nMorning}<input type="checkbox" id="nMorning"${NP.morning?' checked':''}></label>
  <label class="sw">${t.nPartner}<input type="checkbox" id="nPartner"${NP.partner_events?' checked':''}></label>
  <label class="sw">${t.nAssigned}<input type="checkbox" id="nAssigned"${NP.assigned_tasks?' checked':''}></label>`:''}`}

/* ---------- menu ---------- */
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function openExport(){const t=T();const mName=t.mt(S.m,S.y);
 const inst=standalone()?'':deferredInstall?`<button type="button" class="exp" id="xInst"><svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="9" y="3" width="18" height="30" rx="4" fill="#0E4C73"/><path d="M18 10v11m0 0-4-4m4 4 4-4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>${t.install}</b><span>${t.installS}</span></span></button>`:isIOS?`<p class="meta">${t.iosHint}</p>`:'';
 openSheet(`<div class="sh"><button type="button" data-close>${t.close}</button><h3>${t.expT}</h3></div><div class="sb">
 ${inst}
 <button type="button" class="exp" id="xPdf"><svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M8 3h14l8 8v20a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#E0559B"/><path d="M22 3v8h8" fill="#F6A9CF"/><path d="M11 20h14M11 25h10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg><span><b>${t.pdfB}</b><span>${esc(t.pdfS(mName))}</span></span></button>
 <div class="nbox" id="nBox"></div>
 <p class="hint" style="margin:6px 2px 0">${esc(t.outS(S.email||'—'))}</p>
 <button type="button" class="danger" id="xOut">${t.out}</button>
 </div>`,false);
 pushPanel();
 $('sheet').onchange=e=>{const m={nMorning:'morning',nPartner:'partner_events',nAssigned:'assigned_tasks'}[e.target.id];if(m&&S.online)savePrefs({[m]:e.target.checked})};
 $('sheet').onclick=async e=>{if(e.target.closest('[data-close]'))return closeSheet();if(e.target.closest('#xPdf'))return savePdf();
  if(e.target.closest('#nToggle')){if(!S.online)return toast(t.offline);const b=e.target.closest('#nToggle');const on=b.textContent===t.nOff;b.disabled=true;b.textContent=t.nWork;
   if(on){await disablePush();pushPanel()}else{const err=await enablePush();await pushPanel();if(err){const st=$('nStatus');if(st)st.textContent=err}}return}
  if(e.target.closest('#nTestB')){if(!S.online)return toast(t.offline);const{error}=await sb.from('notify_queue').insert({user_id:S.me,kind:'test'});toast(error?t.saveErr:t.nTestSent);return}
  if(e.target.closest('#xInst')&&deferredInstall){deferredInstall.prompt();try{await deferredInstall.userChoice}catch(x){}deferredInstall=null;return closeSheet()}
  if(e.target.closest('#xOut')){if(!await ask(t.outQ,t.outSub,t.out))return;closeSheet();await signOut()}}}
async function deliver(filename,blob){const t=T();const file=new File([blob],filename,{type:blob.type});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})&&(isIOS||matchMedia('(pointer:coarse)').matches)){await navigator.share({files:[file],title:filename});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast(t.fSaved)}

async function savePdf(){const t=T(),y=S.y,m=S.m;try{await document.fonts.ready}catch(e){}
 const W=2339,H=1654,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');const F='Figtree, system-ui, sans-serif';
 g.fillStyle='#FFFFFF';g.fillRect(0,0,W,H);const M=90;g.fillStyle='#0E4C73';g.fillRect(0,0,W,12);
 g.fillStyle='#1D2A35';g.font=`800 66px ${F}`;g.textBaseline='alphabetic';g.fillText(t.mt(m,y),M,M+50);
 g.font=`600 30px ${F}`;g.fillStyle='#5F6B76';const brand='Naš plan · Il nostro piano';g.fillText(brand,W-M-g.measureText(brand).width,M+48);
 const first=dnOf(y,m,1),last=dnOf(y,m+1,0),gs=first-wd(first),ge=last+(6-wd(last)),rows=(ge-gs+1)/7;const all=range(gs,ge);
 const top=M+110,legendH=70,gw=W-2*M,gh=H-top-M-legendH,cw=gw/7,hh=48,rh=(gh-hh)/rows;
 g.font=`700 28px ${F}`;for(let i=0;i<7;i++){g.fillStyle=i===6?'#C23A2E':'#5F6B76';g.fillText(t.dowL[i],M+i*cw+14,top+34)}
 g.strokeStyle='#D9D2C6';g.lineWidth=2;
 const clip=(s,w)=>{if(g.measureText(s).width<=w)return s;while(s.length>1&&g.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…'};
 for(let r=0;r<rows;r++)for(let i=0;i<7;i++){const d=gs+r*7+i,x=M+i*cw,yy=top+hh+r*rh;const[,dm,dd]=parts(d);
  g.fillStyle=dm!==m?'#F4F1EB':'#FFFFFF';g.fillRect(x,yy,cw,rh);g.strokeRect(x,yy,cw,rh);
  const hol=!S.hidden.has('_hol')&&holOf(d);g.font=`800 32px ${F}`;g.fillStyle=dm!==m?'#A3A9AF':(hol||i===6)?'#C23A2E':'#1D2A35';g.fillText(String(dd),x+12,yy+38);
  let ly=yy+38;if(hol){g.font=`600 20px ${F}`;g.fillStyle='#C23A2E';g.fillText(clip(hol,cw-70),x+56,yy+34)}
  if(d===WED_DN){g.font=`700 20px ${F}`;g.fillStyle='#E0559B';g.fillText(clip('♥ '+t.wedding,cw-70),x+56,yy+(hol?60:34))}
  const list=all.filter(o=>o.s<=d&&o.e>=d);const lh=30,maxN=Math.max(0,Math.floor((yy+rh-ly-10)/lh));g.font=`600 21px ${F}`;
  list.slice(0,list.length>maxN?maxN-1:maxN).forEach((o,k)=>{const c=okHex(catOf(o.ev.cat).color);const by=ly+10+k*lh;g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x+10,by,cw-20,lh-4,6):g.rect(x+10,by,cw-20,lh-4);g.fill();
   g.fillStyle=inkOn(c);const tx=(o.ev.allDay===false&&o.ev.t1&&o.s===d?o.ev.t1+' ':'')+(o.ev.title||'');g.fillText(clip(tx,cw-36),x+18,by+20)});
  if(list.length>maxN&&maxN>0){g.fillStyle='#5F6B76';g.font=`700 20px ${F}`;g.fillText('+'+(list.length-maxN+1),x+14,ly+10+(maxN-1)*lh+20)}}
 let lx=M,ly2=H-M-20;g.font=`600 24px ${F}`;for(const c of CATS){if(S.hidden.has(c.id))continue;const n=cname(c);const w=g.measureText(n).width+56;if(lx+w>W-M){break}g.fillStyle=c.color;g.beginPath();g.arc(lx+12,ly2-8,11,0,7);g.fill();g.fillStyle='#1D2A35';g.fillText(n,lx+30,ly2);lx+=w}
 const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',0.9));if(!blob){toast(t.fNo);return}const jpg=new Uint8Array(await blob.arrayBuffer());
 const enc=new TextEncoder(),chunks=[],offs=[];let len=0;const put=x=>{const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);len+=b.length};
 put('%PDF-1.4\n');put(new Uint8Array([37,226,227,207,211,10]));
 const obj=(n,body,stream)=>{offs[n]=len;put(`${n} 0 obj\n${body}\n`);if(stream){put('stream\n');put(stream);put('\nendstream\n')}put('endobj\n')};
 const content=`q 842 0 0 595 0 0 cm /Im0 Do Q`;
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`,jpg);
 obj(5,`<< /Length ${content.length} >>`,content);
 const xref=len;put('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join(''));
 put(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
 const fn=(lang==='hr'?'nas-plan-':'il-nostro-piano-')+y+'-'+p2(m+1)+'.pdf';deliver(fn,new Blob(chunks,{type:'application/pdf'}))}

/* ---------- interactions ---------- */
document.querySelector('#app .lang').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;lang=b.dataset.l;ls.set('np.lang',lang);render();if(S.authed&&S.online&&sb)savePrefs({})});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;S.view=b.dataset.v;ls.set('np.view',S.view);render()});
$('legend').addEventListener('click',e=>{if(e.target.closest('#catsBtn'))return openCats();const b=e.target.closest('[data-cat]');if(!b)return;const id=b.dataset.cat;
 S.hidden.has(id)?S.hidden.delete(id):S.hidden.add(id);ls.set('np.hidden',JSON.stringify([...S.hidden]));render()});
const shiftM=k=>{let m=S.m+k,y=S.y;while(m<0){m+=12;y--}while(m>11){m-=12;y++}S.m=m;S.y=y;const td=todayDn(),[ty,tm]=parts(td);S.sel=(ty===y&&tm===m)?td:dnOf(y,m,1);month(k>0?'slide-l':'slide-r')};
const shiftY=k=>{S.yy+=k;year(k>0?'slide-l':'slide-r')};
$('mPrev').onclick=()=>shiftM(-1);$('mNext').onclick=()=>shiftM(1);
$('mToday').onclick=()=>{const td=todayDn();[S.y,S.m]=parts(td);S.sel=td;month()};
$('yPrev').onclick=()=>shiftY(-1);$('yNext').onclick=()=>shiftY(1);$('yToday').onclick=()=>{S.yy=parts(todayDn())[0];year()};
$('grid').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=+b.dataset.d;const[y,m]=parts(d);
 if(m!==S.m||y!==S.y){S.y=y;S.m=m;S.sel=d;month()}else{S.sel=d;month();}});
const taskClicks=e=>{const c=e.target.closest('[data-done]');if(c){toggleDone(c.dataset.done);return true}const k=e.target.closest('[data-task]');if(k){openTask(k.dataset.task);return true}const a=e.target.closest('[data-addtask]');if(a){openTask(null,+a.dataset.addtask);return true}const aw=e.target.closest('[data-addweek]');if(aw){openTask(null,+aw.dataset.addweek,'week');return true}if(e.target.closest('#inAirBtn')){openInAir();return true}return false};
$('dayPanel').addEventListener('click',e=>{if(taskClicks(e))return;const a=e.target.closest('[data-add]');if(a)return openEvent(null,+a.dataset.add);const r=e.target.closest('[data-id]');if(r)openEvent(r.dataset.id)});
$('week').addEventListener('click',taskClicks);
const shiftW=k=>{S.wk+=7*k;week(k>0?'slide-l':'slide-r')};
$('wPrev').onclick=()=>shiftW(-1);$('wNext').onclick=()=>shiftW(1);$('wToday').onclick=()=>{const td=todayDn();S.wk=td-wd(td);week()};
$('agenda').addEventListener('click',e=>{const r=e.target.closest('[data-id]');if(r)openEvent(r.dataset.id)});
$('years').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;S.y=S.yy;S.m=+b.dataset.m;const td=todayDn(),[ty,tm]=parts(td);S.sel=(ty===S.y&&tm===S.m)?td:dnOf(S.y,S.m,1);S.view='month';ls.set('np.view','month');render()});
$('fab').onclick=()=>{if(S.view==='week'){const td=todayDn();return openTask(null,(td>=S.wk&&td<=S.wk+6)?td:S.wk)}openEvent(null,S.view==='month'?S.sel:todayDn())};
$('expBtn').onclick=openExport;
$('ov').addEventListener('click',e=>{if(e.target===$('ov'))closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('cfOv').hidden)return;if(!$('ov').hidden)closeSheet();return}
 if(!$('ov').hidden||!$('cfOv').hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 if(e.key==='ArrowLeft'){S.view==='month'?shiftM(-1):S.view==='year'?shiftY(-1):S.view==='week'?shiftW(-1):0}if(e.key==='ArrowRight'){S.view==='month'?shiftM(1):S.view==='year'?shiftY(1):S.view==='week'?shiftW(1):0}});
let tx=null;const sw=$('main');
sw.addEventListener('touchstart',e=>{if(e.touches.length!==1){tx=null;return}tx={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:true});
sw.addEventListener('touchend',e=>{if(!tx)return;const p=e.changedTouches[0],dx=p.clientX-tx.x,dy=p.clientY-tx.y,dt=Date.now()-tx.t;tx=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy)&&dt<700){if(S.view==='month')shiftM(dx<0?1:-1);else if(S.view==='year')shiftY(dx<0?1:-1);else if(S.view==='week')shiftW(dx<0?1:-1)}},{passive:true});
const ro=new ResizeObserver(()=>{if(S.view!=='month')return;const w=$('grid').clientWidth>=600;if(w!==lastWide)month()});ro.observe($('grid'));
setInterval(()=>{if($('ov').hidden)chrome()},60000);
$('rem').addEventListener('click',e=>{const x=e.target.closest('[data-dis]');if(x){S.dis.add(x.dataset.dis);ls.set('np.dis',JSON.stringify([...S.dis].slice(-200)));remBox();return}const k=e.target.closest('[data-task]');if(k)return openTask(k.dataset.task);const o=e.target.closest('[data-id]');if(o)openEvent(o.dataset.id)});

/* ---------- Supabase ---------- */
const toRow=d=>({title:d.title,cat:d.cat==='_none'?null:d.cat,start_date:d.start,end_date:d.end||d.start,all_day:d.allDay,t1:d.t1||'',t2:d.t2||'',place:d.place||'',notes:d.notes||'',who:d.who,rep:d.rep,until:d.until||null});
const fromRow=r=>({id:r.id,title:r.title,cat:r.cat||'_none',start:r.start_date,end:r.end_date,allDay:r.all_day,t1:r.t1||'',t2:r.t2||'',place:r.place||'',notes:r.notes||'',who:r.who,rep:r.rep,until:r.until||'',
 createdBy:r.created_by,createdAt:Date.parse(r.created_at)||0,updatedBy:r.updated_by,updatedAt:Date.parse(r.updated_at)||0});
async function saveCat(id,c){if(!canWrite())throw{code:'offline'};const{error}=await sb.from('categories').upsert({id,it:c.it,hr:c.hr,color:okHex(c.color),sort:c.order??100,deleted:!!c.deleted,updated_at:new Date().toISOString()});if(error)throw error;cache.save()}
async function loadEvents(){const{data,error}=await sb.from('events').select('*').order('start_date');if(error)throw error;S.events=data.map(fromRow);S.loaded=true;S.note='';cache.save();render()}
async function loadCats(){const{data,error}=await sb.from('categories').select('*');if(error)throw error;const m={};data.forEach(r=>m[r.id]={it:r.it,hr:r.hr,color:r.color,order:r.sort,deleted:r.deleted});S.dbCats=m;cache.save();render()}
async function loadAlerts(){if(!S.me)return;const{data,error}=await sb.from('alerts').select('event_id,minutes').eq('user_id',S.me);if(error)throw error;const m={};data.forEach(r=>m[r.event_id]=r.minutes);S.alerts=m;cache.save();render()}
const fromTask=r=>({id:r.id,title:r.title,due:r.due||'',dueKind:r.due_kind||'day',priority:r.priority||2,owner:r.owner||null,cat:r.cat||'_none',notes:r.notes||'',done:!!r.done,doneAt:Date.parse(r.done_at)||0,doneBy:r.done_by,
 createdBy:r.created_by,createdAt:Date.parse(r.created_at)||0,updatedBy:r.updated_by,updatedAt:Date.parse(r.updated_at)||0});
async function loadTasks(){const{data,error}=await sb.from('tasks').select('*').order('due');if(error)throw error;S.tasks=data.map(fromTask);cache.save();render()}
async function loadTaskAlerts(){if(!S.me)return;const{data,error}=await sb.from('task_alerts').select('task_id,minutes').eq('user_id',S.me);if(error)throw error;const m={};data.forEach(r=>m[r.task_id]=r.minutes);S.talerts=m;cache.save();render()}
async function loadMembers(){const{data,error}=await sb.from('members').select('user_id,name');if(error)throw error;const m={};data.forEach(r=>m[r.user_id]=r.name);MEMBERS=m;cache.save();return m}
let chan=null,reloadT=null;
const loadAll=async()=>{try{await Promise.all([loadEvents(),loadCats(),loadAlerts(),loadTasks(),loadTaskAlerts()])}catch(e){S.note='timeout';S.err=(e&&(e.message||e.code))||'';render()}};
let reloadT2=null;function subscribe(){if(chan)return;const later=fn=>{clearTimeout(reloadT);reloadT=setTimeout(fn,250)};const later2=fn=>{clearTimeout(reloadT2);reloadT2=setTimeout(fn,250)};
 chan=sb.channel('nas-plan').on('postgres_changes',{event:'*',schema:'public',table:'events'},()=>later(()=>loadEvents().catch(()=>{})))
  .on('postgres_changes',{event:'*',schema:'public',table:'categories'},()=>loadCats().catch(()=>{}))
  .on('postgres_changes',{event:'*',schema:'public',table:'alerts'},()=>loadAlerts().catch(()=>{}))
  .on('postgres_changes',{event:'*',schema:'public',table:'tasks'},()=>later2(()=>loadTasks().catch(()=>{})))
  .on('postgres_changes',{event:'*',schema:'public',table:'task_alerts'},()=>loadTaskAlerts().catch(()=>{})).subscribe()}
let lgKey='';
function showLogin(msg){if(msg&&T()[msg])lgKey=msg;else lgKey=msg||'';msg=lgKey&&T()[lgKey]?T()[lgKey]:lgKey;$('app').hidden=true;$('fab').hidden=true;const t=T();const l=$('login');l.hidden=false;
 $('lgT').textContent=t.app;$('lgS').textContent=t.loginSub;$('lgE').textContent=t.email;$('lgP').textContent=t.pass;$('lgB').textContent=t.enter;
 const er=$('lgErr');er.textContent=msg||'';er.hidden=!msg;
 document.querySelectorAll('#login .lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)))}
async function enterApp(sess){S.authed=true;S.me=sess.user.id;S.email=sess.user.email||'';$('login').hidden=true;$('app').hidden=false;render();
 if(!S.online)return;try{const m=await loadMembers();if(!m[S.me]){await sb.auth.signOut();S.authed=false;return showLogin('notMember')}}catch(e){S.note='timeout';S.err=(e&&(e.message||e.code))||'';render();return}
 await loadAll();subscribe();syncPush()}
async function signOut(){try{await sb.auth.signOut()}catch(e){}if(chan){sb.removeChannel(chan);chan=null}S.authed=false;S.me=null;S.events=[];S.alerts={};S.tasks=[];S.talerts={};MEMBERS={};try{localStorage.removeItem('np.cache')}catch(e){}showLogin('')}
$('lgForm').addEventListener('submit',async e=>{e.preventDefault();const t=T(),btn=$('lgB');if(!navigator.onLine)return showLogin('noNet');btn.disabled=true;
 const{data,error}=await sb.auth.signInWithPassword({email:$('lgEm').value.trim(),password:$('lgPw').value});btn.disabled=false;
 if(error)return showLogin(error.status===400||/invalid/i.test(error.message)?'badLogin':'noNet');$('lgPw').value='';enterApp(data.session)});
document.querySelector('#login .lang').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;lang=b.dataset.l;ls.set('np.lang',lang);showLogin(lgKey)});
addEventListener('online',()=>{S.online=true;render();if(S.authed)loadAll()});addEventListener('offline',()=>{S.online=false;render()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.authed&&S.online)loadAll()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
(async()=>{
 const C=window.NAS_PLAN_CONFIG||{};
 if(!window.supabase||!C.url||!C.key){showLogin('Config mancante / Nedostaje konfiguracija');return}
 sb=window.supabase.createClient(C.url,C.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'np.auth'}});
 cache.load();
 const{data}=await sb.auth.getSession();
 if(data&&data.session)enterApp(data.session);else showLogin('');
 sb.auth.onAuthStateChange((ev,sess)=>{if(ev==='SIGNED_OUT'&&S.authed){S.authed=false;showLogin('')}});
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});let r=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(r||!had)return;r=true;location.reload()})}
})();

}
