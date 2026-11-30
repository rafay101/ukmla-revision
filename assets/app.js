"use strict";
/* ================= question loading API (used by q/*.js) ================= */
const QUESTIONS = [];
function addBatch(specialty, list){ list.forEach(q => { q.specialty = q.specialty || specialty; if (q.answer === undefined) q.answer = 0; QUESTIONS.push(q); }); }

/* ================= category tree ================= */
const TREE = [
  {name:"Dermatology"},
  {name:"ENT", label:"Ear, nose and throat"},
  {name:"Ethics and law"},
  {name:"Medicine", children:["Cardiology","Endocrinology","Gastroenterology","Geriatric medicine","Haematology","Immunology","Infectious diseases","Metabolic medicine","Nephrology","Neurology","Oncology","Palliative care","Respiratory"]},
  {name:"Musculoskeletal", children:["Orthopaedics","Rheumatology"]},
  {name:"Obstetrics and gynaecology", children:["Contraception","Gynaecology","Obstetrics"]},
  {name:"Ophthalmology"},
  {name:"Paediatrics"},
  {name:"Pharmacology"},
  {name:"Psychiatry"},
  {name:"Statistics"},
  {name:"Surgery", children:["Anaesthetics and perioperative care","Breast","Colorectal","General surgery","Neurosurgery","Paediatric surgery","Upper GI and hepatobiliary","Urology","Vascular"]}
];
const LABEL = {ENT:"Ear, nose and throat"};
const lab = s => LABEL[s] || s;

/* ================= utilities ================= */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L = "ABCDE";
const pct = (a,b) => b ? Math.round(a/b*100) : 0;
function hid(s){ let h = 2166136261; for (let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h>>>0).toString(36); }
function shuffle(a){ a = a.slice(); for (let j=a.length-1;j>0;j--){ const r = Math.floor(Math.random()*(j+1)); [a[j],a[r]] = [a[r],a[j]]; } return a; }
function dayKey(t=Date.now()){ const d = new Date(t); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function fmtTime(ms){ const s = Math.max(0, Math.round(ms/1000)); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60; return (h? h+":"+String(m).padStart(2,"0") : m) + ":" + String(x).padStart(2,"0"); }
function ago(t){ const s = (Date.now()-t)/1000; if (s<60) return "just now"; if (s<3600) return Math.floor(s/60)+" min ago"; if (s<86400) return Math.floor(s/3600)+" h ago"; const d = Math.floor(s/86400); return d===1 ? "yesterday" : d+" days ago"; }
function colorFor(p){ return p>=70 ? "#40c057" : p>=50 ? "#fab005" : "#fa5252"; }
function toast(msg){ const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(()=>t.remove(), 2200); }

/* ================= storage ================= */
const KEY = "ukmla.v2";
function blank(){ return {v:2, qs:{}, sessions:[], days:{}, settings:{goal:40, examDate:"", theme:"auto", sel:null}}; }
function load(){ try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v===2){ const b = blank(); return {...b, ...d, settings:{...b.settings, ...(d.settings||{})}}; } } catch(e){} return blank(); }
let DB = load();
let saveT = 0;
function save(now){ clearTimeout(saveT); const w = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch(e){} }; if (now) w(); else saveT = setTimeout(w, 250); }

/* ================= indexes built after load ================= */
let QMAP = {}, TOPICS = [], TOPIC_IDX = {}, LEAVES = [], NODES = [];
function buildIndex(){
  QMAP = {};
  QUESTIONS.forEach(q => { let id = hid(q.specialty+"|"+q.stem); while (QMAP[id] && QMAP[id] !== q) id += "x"; q.id = id; QMAP[id] = q; });
  TOPICS = []; TOPIC_IDX = {};
  QUESTIONS.forEach(q => { const k = q.specialty+"||"+q.topic; if (!(k in TOPIC_IDX)){ TOPIC_IDX[k] = TOPICS.length; TOPICS.push({k, spec:q.specialty, topic:q.topic, qids:[]}); } TOPICS[TOPIC_IDX[k]].qids.push(q.id); q.ti = TOPIC_IDX[k]; });
  // nodes: top-level (with optional children) -> leaves (specialties) -> topics
  const specs = [...new Set(QUESTIONS.map(q=>q.specialty))];
  const known = new Set();
  NODES = [];
  TREE.forEach(n => {
    if (n.children){
      const kids = n.children.filter(c => specs.includes(c));
      kids.forEach(c=>known.add(c));
      if (kids.length) NODES.push({name:n.name, label:lab(n.name), kids:kids.map(c=>({name:c, label:lab(c)}))});
    } else if (specs.includes(n.name)){ known.add(n.name); NODES.push({name:n.name, label:lab(n.name), leaf:true}); }
  });
  specs.filter(s=>!known.has(s)).sort().forEach(s => NODES.push({name:s, label:lab(s), leaf:true}));
  LEAVES = [];
  NODES.forEach(n => (n.leaf ? [n] : n.kids).forEach(l => { l.topics = TOPICS.map((t,i)=>t.spec===l.name ? i : -1).filter(i=>i>=0).sort((a,b)=>TOPICS[a].topic.localeCompare(TOPICS[b].topic)); LEAVES.push(l); }));
  NODES.forEach(n => { n.topics = n.leaf ? n.topics : n.kids.flatMap(k=>k.topics); });
}

/* ================= per-question stats ================= */
function qs(id){ return DB.qs[id]; }
function status(id){ const s = DB.qs[id]; if (!s || !s.a || !s.a.length) return "new"; return s.a[s.a.length-1][2] ? "ok" : "no"; }
function statsFor(qids){
  let ok=0, no=0, att=0, cor=0, ms=0, msn=0;
  qids.forEach(id => { const st = status(id); if (st==="ok") ok++; else if (st==="no") no++; const s = DB.qs[id]; if (s && s.a) s.a.forEach(a => { att++; cor += a[2]; if (a[3]){ ms += a[3]; msn++; } }); });
  return {total:qids.length, ok, no, seen:ok+no, att, cor, acc:pct(cor, att), avgMs: msn ? ms/msn : 0};
}
function record(id, k, ms){
  const q = QMAP[id]; const ok = k === q.answer;
  const s = DB.qs[id] || (DB.qs[id] = {a:[]}); if (!s.a) s.a = [];
  s.a.push([Date.now(), k, ok?1:0, Math.round(ms||0)]);
  const d = dayKey(); DB.days[d] = DB.days[d] || [0,0]; if (typeof DB.days[d] === "number") DB.days[d] = [DB.days[d],0];
  DB.days[d][0]++; DB.days[d][1] += ok?1:0;
  save(); return ok;
}
function dayCount(d){ const v = DB.days[d]; return !v ? 0 : typeof v === "number" ? v : v[0]; }
function streak(){ let n = 0; const t = new Date(); if (!dayCount(dayKey(t))) t.setDate(t.getDate()-1); while (dayCount(dayKey(t))){ n++; t.setDate(t.getDate()-1); } return n; }
function allIds(){ return QUESTIONS.map(q=>q.id); }

/* ================= icons ================= */
const IC = {
  home:'<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  bank:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/>',
  exam:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  review:'<path d="M4 4h16v13H8l-4 4z"/><path d="M8 9h8M8 13h5"/>',
  perf:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  left:'<path d="M15 18l-6-6 6-6"/>', right:'<path d="M9 18l6-6-6-6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  play:'<path d="M7 4v16l13-8z"/>'
};
const icon = (n, s=18) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

/* ================= shell ================= */
function shell(){
  document.body.innerHTML = `
  <div class="shell">
    <aside class="side" id="side">
      <div class="brandbar"><div class="logo">MLA</div><div><b>UKMLA Revision</b><span>AKT question bank</span></div></div>
      <nav class="nav" id="nav">
        <h6>Practice</h6>
        <a href="#/dashboard" data-v="dashboard">${icon("home")}Dashboard</a>
        <a href="#/bank" data-v="bank">${icon("bank")}Question bank<span class="pill" id="navCount"></span></a>
        <a href="#/mock" data-v="mock">${icon("exam")}Mock exam</a>
        <h6>Progress</h6>
        <a href="#/review" data-v="review">${icon("review")}Review &amp; search</a>
        <a href="#/performance" data-v="performance">${icon("perf")}Performance</a>
      </nav>
      <div class="sidefoot">
        <div class="theme" id="theme"><button data-t="auto">Auto</button><button data-t="light">Light</button><button data-t="dark">Dark</button></div>
        Progress is saved in this browser. Export it from Performance to move devices.
      </div>
    </aside>
    <div class="main">
      <div class="topbar"><button id="burger" aria-label="Menu">${icon("menu",22)}</button><b>UKMLA Revision</b></div>
      <div id="view"></div>
    </div>
  </div>`;
  $("#burger").onclick = () => { $("#side").classList.add("open"); const s = document.createElement("div"); s.className="scrim"; s.onclick=()=>{ $("#side").classList.remove("open"); s.remove(); }; document.body.appendChild(s); };
  $("#nav").addEventListener("click", e => { if (e.target.closest("a")){ $("#side").classList.remove("open"); $(".scrim")?.remove(); } });
  $$("#theme button").forEach(b => b.onclick = () => { DB.settings.theme = b.dataset.t; save(); applyTheme(); });
  applyTheme();
}
function applyTheme(){ const t = DB.settings.theme; if (t==="auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); $$("#theme button").forEach(b=>b.classList.toggle("on", b.dataset.t===t)); }
function setNav(v){ $$("#nav a").forEach(a => a.classList.toggle("on", a.dataset.v===v)); $("#navCount").textContent = QUESTIONS.length; }

/* ================= router ================= */
let timer = 0, keyHandler = null;
function stopTimer(){ clearInterval(timer); timer = 0; }
function route(){
  stopTimer(); if (keyHandler){ document.removeEventListener("keydown", keyHandler); keyHandler = null; }
  const [v, arg, arg2] = (location.hash.replace(/^#\/?/,"") || "dashboard").split("/");
  const view = $("#view"); window.scrollTo(0,0);
  const map = {dashboard:Dashboard, bank:Bank, mock:Mock, review:Review, performance:Performance, session:Session, results:Results};
  (map[v] || Dashboard)(view, arg, arg2);
  setNav(v === "session" || v === "results" ? "" : (map[v] ? v : "dashboard"));
}
function go(h){ if (location.hash === h) route(); else location.hash = h; }

/* ================= sessions ================= */
function newSession({qids, mode="tutor", name="Custom session", limit=0}){
  const s = {id: Date.now().toString(36)+Math.random().toString(36).slice(2,6), name, mode, created: Date.now(), updated: Date.now(),
    qids, orders:{}, cur:0, resp:{}, sel:{}, flags:{}, struck:{}, qt:{}, elapsed:0, limit, done:false};
  qids.forEach(id => s.orders[id] = shuffle([...Array(QMAP[id].options.length).keys()]));
  DB.sessions.unshift(s); DB.sessions = DB.sessions.slice(0, 40); save(true);
  go("#/session/"+s.id);
}
function getSession(id){ const s = DB.sessions.find(x=>x.id===id); if (s) s.qids = s.qids.filter(q=>QMAP[q]); return s; }
function sessionScore(s){ let c=0, a=0; s.qids.forEach(id => { const r = s.resp[id]; if (r){ a++; c += r.ok?1:0; } else if (s.mode==="exam" && !s.done && s.sel[id]!==undefined) a++; }); return {c, a, n:s.qids.length}; }
function sessionRow(s){
  const sc = sessionScore(s);
  const label = s.done ? `<span class="chip ${pct(sc.c,sc.n)>=60?"good":"bad"}">${pct(sc.c, sc.n)}%</span>` : `<span class="chip brand">${sc.a}/${sc.n} answered</span>`;
  return `<li><div class="grow" style="min-width:0"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</div>
    <div class="tiny muted">${s.mode==="exam"?"Timed exam":"Tutor"} · ${s.qids.length} questions · ${ago(s.updated||s.created)}</div></div>${label}
    <a class="btn sm ${s.done?"ghost":""}" href="#/${s.done?"results":"session"}/${s.id}">${s.done?"Review":"Continue"}</a></li>`;
}

/* ================= common widgets ================= */
function stackBar(st){ return `<div class="stack"><i class="g" style="width:${pct(st.ok,st.total)}%"></i><i class="r" style="width:${pct(st.no,st.total)}%"></i></div>`; }
function ring(val, max, color, inner){ const r = 52, c = 2*Math.PI*r, p = Math.min(1, max ? val/max : 0);
  return `<div class="ring"><svg viewBox="0 0 120 120" width="100%" height="100%"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/>
  <circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c*p} ${c}"/></svg><div class="in">${inner}</div></div>`; }
function heatmap(weeks=18){
  const end = new Date(); end.setHours(0,0,0,0); const start = new Date(end); start.setDate(start.getDate() - (weeks*7 - 1) - end.getDay());
  let cells = ""; for (let d = new Date(start); d <= end; d.setDate(d.getDate()+1)){ const n = dayCount(dayKey(d)); const l = n===0?0:n<10?1:n<25?2:n<50?3:4; cells += `<i class="${l?"l"+l:""}" title="${dayKey(d)}: ${n} answered"></i>`; }
  return `<div class="heat">${cells}</div>`;
}
function topicRanking(minAtt=2){
  return TOPICS.map((t,i)=>({i, t, st:statsFor(t.qids)})).filter(x=>x.st.att>=minAtt);
}
function modal(html, onReady){ const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="card"><div class="bd">${html}</div></div>`; m.onclick = e => { if (e.target===m) m.remove(); }; document.body.appendChild(m); onReady && onReady(m); return m; }

/* ================= DASHBOARD ================= */
function Dashboard(el){
  const ids = allIds(), st = statsFor(ids), today = dayCount(dayKey()), goal = DB.settings.goal || 40;
  const last7 = [...Array(7).keys()].map(i => { const d = new Date(); d.setDate(d.getDate()-i); const v = DB.days[dayKey(d)]; return Array.isArray(v) ? v : [v||0, 0]; });
  const a7 = last7.reduce((s,v)=>s+v[0],0), c7 = last7.reduce((s,v)=>s+v[1],0);
  const exam = DB.settings.examDate ? Math.ceil((new Date(DB.settings.examDate+"T09:00") - Date.now())/86400000) : null;
  const weak = topicRanking().filter(x=>x.st.acc<70).sort((a,b)=>a.st.acc-b.st.acc || b.st.att-a.st.att).slice(0,6);
  const open = DB.sessions.find(s=>!s.done);
  const hr = new Date().getHours(); const greet = hr<12 ? "Good morning" : hr<18 ? "Good afternoon" : "Good evening";
  el.innerHTML = `<div class="page">
    <div class="ph"><div><h1>${greet}</h1><p>${new Date().toLocaleDateString("en-GB",{weekday:"long", day:"numeric", month:"long"})}</p></div>
      <button class="chip ${exam!==null && exam>=0 ? "brand" : ""}" id="examChip" style="cursor:pointer;font-size:13px;padding:6px 12px">📅 ${exam!==null ? (exam>=0 ? `<b>${exam}</b>&nbsp;days until your exam` : "Exam date passed – update") : "Set your exam date"}</button></div>
    <div class="grid g2">
      <div class="card hero"><div class="bd">
        <h2 style="font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 8px;opacity:.85">Question bank</h2>
        <div style="font-size:22px;font-weight:700;letter-spacing:-.01em">You've answered ${st.seen.toLocaleString()} of ${st.total.toLocaleString()} questions${st.att?` with an average score of ${st.acc}%`:""}.</div>
        <div class="mt">${stackBar(st)}</div>
        <div class="legend" style="opacity:.9"><span style="--c:#40c057">${st.ok} correct</span><span style="--c:#fa5252">${st.no} incorrect</span><span style="--c:rgba(255,255,255,.35)">${st.total-st.seen} unanswered</span></div>
        <div class="row wrap mt2">
          ${open?`<a class="btn white" href="#/session/${open.id}">${icon("play",16)} Continue “${esc(open.name)}”</a>`:""}
          <button class="btn ${open?"ghost":"white"}" id="quick" style="${open?"color:#fff;border-color:rgba(255,255,255,.5)":""}">Quick 20 unanswered</button>
          <a class="btn ghost" href="#/bank" style="color:#fff;border-color:rgba(255,255,255,.5)">Build a session</a>
        </div>
      </div></div>
      <div class="card"><div class="hd"><h2>Today</h2><button class="btn sm ghost" id="goalBtn">Goal: ${goal}</button></div><div class="bd row" style="gap:18px">
        ${ring(today, goal, today>=goal?"#40c057":"var(--brand)", `<div><b>${today}</b><span class="tiny muted">of ${goal}</span></div>`)}
        <div><div style="font-weight:700;font-size:16px">${today>=goal?"Daily goal reached 🎉":today?`${goal-today} to go today`:"Start today's questions"}</div>
        <div class="small muted mt">🔥 <b>${streak()}</b> day streak</div>
        <div class="small muted">Last 7 days: <b>${a7}</b> answered${a7?`, ${pct(c7,a7)}% correct`:""}</div></div>
      </div></div>
    </div>
    <div class="grid g4 mt2">
      <div class="card stat"><div class="lbl">Accuracy</div><div class="val">${st.att?st.acc+"%":"–"}</div><div class="sub">${st.att} attempts</div></div>
      <div class="card stat"><div class="lbl">Coverage</div><div class="val">${pct(st.seen,st.total)}%</div><div class="sub">${st.total-st.seen} still unseen</div></div>
      <div class="card stat"><div class="lbl">To review</div><div class="val">${st.no}</div><div class="sub">last attempt incorrect</div></div>
      <div class="card stat"><div class="lbl">Avg time</div><div class="val">${st.avgMs?fmtTime(st.avgMs):"–"}</div><div class="sub">per question (exam ~1:12)</div></div>
    </div>
    <div class="grid g2 mt2">
      <div class="card"><div class="hd"><h2>Specialties</h2><a class="btn sm ghost" href="#/performance">Full breakdown</a></div><div class="bd"><ul class="list">
        ${LEAVES.map(l => { const s = statsFor(l.topics.flatMap(i=>TOPICS[i].qids)); return `<li><div class="grow"><div style="font-weight:600">${esc(l.label)}</div><div class="tiny muted">${s.seen} of ${s.total} answered</div></div>
          <div style="width:40%">${stackBar(s)}</div><div class="pct" style="color:${s.att?colorFor(s.acc):"var(--faint)"}">${s.att?s.acc+"%":"–"}</div></li>`; }).join("")}
      </ul></div></div>
      <div class="card"><div class="hd"><h2>Recent sessions</h2></div><div class="bd">
        ${DB.sessions.length?`<ul class="list">${DB.sessions.slice(0,6).map(sessionRow).join("")}</ul>`:`<div class="empty">No sessions yet. Start with a quick 20.</div>`}
      </div></div>
    </div>
    <div class="grid g2 mt2">
      <div class="card"><div class="hd"><h2>Activity</h2><span class="tiny muted">last 18 weeks</span></div><div class="bd">${heatmap()}
        <div class="legend tiny muted"><span style="--c:var(--surface2)">none</span><span style="--c:#b2f2bb">1–9</span><span style="--c:#69db7c">10–24</span><span style="--c:#40c057">25–49</span><span style="--c:#2b8a3e">50+</span></div></div></div>
      <div class="card"><div class="hd"><h2>Focus areas</h2>${weak.length?`<button class="btn sm soft" id="weakGo">Practise these</button>`:""}</div><div class="bd">
        ${weak.length?`<ul class="list">${weak.map(w=>`<li><span class="dot r"></span><div class="grow" style="min-width:0"><div style="font-weight:600;font-size:14px">${esc(w.t.topic)}</div><div class="tiny muted">${esc(lab(w.t.spec))} · ${w.st.cor}/${w.st.att} correct</div></div><div class="pct" style="color:${colorFor(w.st.acc)}">${w.st.acc}%</div></li>`).join("")}</ul>`
        :`<div class="empty">Your weakest topics will appear here once you've answered a few questions.</div>`}
      </div></div>
    </div>
  </div>
  <footer class="note">Original questions written for revision, based on current NICE guidance, UK national pathways and specialist society guidelines (checked November 2026). Always confirm against current local protocols.</footer>`;
  $("#quick").onclick = () => { const pool = shuffle(ids.filter(id=>status(id)==="new")); const pick = (pool.length ? pool : shuffle(ids)).slice(0,20); newSession({qids:pick, name:"Quick 20"+(pool.length?" (unanswered)":"")}); };
  $("#goalBtn").onclick = () => { const v = prompt("Daily question goal", goal); const n = parseInt(v); if (n>0){ DB.settings.goal = n; save(); route(); } };
  $("#examChip").onclick = () => modal(`<h3 style="margin:0 0 6px">Exam date</h3><p class="small muted" style="margin-top:0">Used for your countdown.</p><input type="date" class="input" id="ed" value="${DB.settings.examDate||""}"><div class="row mt" style="justify-content:flex-end"><button class="btn ghost" id="edc">Clear</button><button class="btn" id="eds">Save</button></div>`, m => {
    $("#eds",m).onclick = () => { DB.settings.examDate = $("#ed",m).value; save(); m.remove(); route(); };
    $("#edc",m).onclick = () => { DB.settings.examDate = ""; save(); m.remove(); route(); }; });
  if (weak.length) $("#weakGo").onclick = () => { const q = weak.flatMap(w=>w.t.qids); const order = shuffle(q).sort((a,b)=>(status(a)==="no"?0:1)-(status(b)==="no"?0:1)); newSession({qids:order.slice(0,30), name:"Focus: weakest topics"}); };
}

/* ================= QUESTION BANK ================= */
let bankOpen = new Set(), bankFilter = "all", bankMode = "tutor", bankCount = 20, bankShuffle = true;
let SEL = null;
function selInit(){ if (SEL) return; const saved = DB.settings.sel; SEL = new Set(saved ? saved.map(k=>TOPIC_IDX[k]).filter(i=>i!==undefined) : TOPICS.map((_,i)=>i)); }
function selSave(){ DB.settings.sel = [...SEL].map(i=>TOPICS[i].k); save(); }
function triState(list){ const n = list.filter(i=>SEL.has(i)).length; return n===0 ? "" : n===list.length ? "on" : "mid"; }
function filterIds(ids, f){ return ids.filter(id => f==="all" ? true : f==="new" ? status(id)==="new" : f==="no" ? status(id)==="no" : f==="flag" ? !!(DB.qs[id] && DB.qs[id].f) : f==="seen" ? status(id)!=="new" : true); }
function rowHtml({level, key, label, topics, kind, open, expandable}){
  const ids = topics.flatMap(i=>TOPICS[i].qids), st = statsFor(ids);
  const g = pct(st.ok, st.total), r = pct(st.no, st.total);
  return `<div class="trow ${level===0&&kind==="all"?"all":""} lv${level}" data-key="${key}" data-kind="${kind}">
    <div class="fill" style="background:linear-gradient(90deg,var(--good-fill) 0 ${g}%,var(--bad-fill) ${g}% ${g+r}%,transparent ${g+r}%)"></div>
    <span class="cb ${triState(topics)}"></span>
    <span class="tog ${expandable?"":"ph"}" data-tog="${key}">${open?"−":"+"}</span>
    <span class="nm">${esc(label)}</span>
    <span class="acc" style="color:${st.att?colorFor(st.acc):"var(--faint)"}">${st.att?st.acc+"%":""}</span>
    <span class="cnt">${kind==="all"?"Attempted ":""}${st.seen.toLocaleString()} of ${st.total.toLocaleString()}</span></div>`;
}
function topicRow(i){
  const t = TOPICS[i], st = statsFor(t.qids);
  const d = st.seen===0 ? "" : st.no===0 ? "g" : st.ok===0 ? "r" : "a";
  return `<div class="trow lv2" data-key="t${i}" data-kind="topic"><div class="fill"></div><span class="cb ${SEL.has(i)?"on":""}"></span><span class="dot ${d}"></span>
    <span class="nm">${esc(t.topic)}</span><span class="cnt">${st.seen} of ${st.total}</span></div>`;
}
function Bank(el){
  selInit();
  const render = () => {
    const allTopics = TOPICS.map((_,i)=>i);
    let rows = rowHtml({level:0, key:"all", label:"All", topics:allTopics, kind:"all"});
    NODES.forEach((n,ni) => {
      const k = "n"+ni, open = bankOpen.has(k);
      rows += rowHtml({level:0, key:k, label:n.label, topics:n.topics, kind:"node", open, expandable:true});
      if (open){
        if (n.leaf) rows += n.topics.map(topicRow).join("");
        else n.kids.forEach((c,ci) => { const ck = k+"_"+ci, co = bankOpen.has(ck);
          rows += rowHtml({level:1, key:ck, label:c.label, topics:c.topics, kind:"leaf", open:co, expandable:true});
          if (co) rows += c.topics.map(topicRow).join(""); });
      }
    });
    const selIds = [...SEL].flatMap(i=>TOPICS[i].qids);
    const pool = filterIds(selIds, bankFilter);
    const fc = f => filterIds(selIds, f).length;
    el.innerHTML = `<div class="page">
      <div class="ph"><div><h1>Question bank</h1><p>Tick categories or open them to choose individual topics. Bars show your correct (green) and incorrect (red) answers.</p></div></div>
      <div class="grid g2">
        <div class="card"><div class="hd"><h2>Categories</h2><div class="row"><button class="btn sm ghost" id="expAll">Expand all</button><button class="btn sm ghost" id="colAll">Collapse</button></div></div><div class="bd"><div class="tree" id="tree">${rows}</div></div></div>
        <div>
          <div class="card"><div class="hd"><h2>Session options</h2></div><div class="bd">
            <div class="field"><label>Questions</label><div class="seg" id="fseg">
              ${[["all","All"],["new","Unanswered"],["no","Incorrect"],["flag","Flagged"]].map(([f,t])=>`<button data-f="${f}" class="${bankFilter===f?"on":""}">${t} <span class="faint">${fc(f)}</span></button>`).join("")}
            </div></div>
            <div class="field mt2"><label>Mode</label><div class="seg" id="mseg">
              <button data-m="tutor" class="${bankMode==="tutor"?"on":""}">Tutor</button><button data-m="exam" class="${bankMode==="exam"?"on":""}">Timed exam</button></div>
              <p class="tiny muted mb0" style="margin-top:8px">${bankMode==="tutor"?"See the answer and explanation after each question.":"No feedback until you submit. 72 seconds per question, as in the AKT."}</p></div>
            <div class="field mt2"><label>Number of questions</label><div class="row">
              <button class="iconbtn" data-n="-5">−</button><input class="input numin" id="num" type="number" min="1" value="${bankCount}"><button class="iconbtn" data-n="5">+</button>
              <span class="small muted">of ${pool.length} available</span></div></div>
            <label class="row small mt2" style="cursor:pointer"><input type="checkbox" id="shuf" ${bankShuffle?"checked":""}> Random order</label>
          </div></div>
          <div class="card mt2"><div class="hd"><h2>Recent sessions</h2></div><div class="bd">${DB.sessions.length?`<ul class="list">${DB.sessions.slice(0,5).map(sessionRow).join("")}</ul>`:`<div class="empty">Sessions you start will appear here.</div>`}</div></div>
        </div>
      </div>
      <div class="startbar"><div class="grow" id="sinfo"></div>
        <button class="btn lg" id="start">${icon("play",16)} Start questions</button></div>
    </div>`;
    $("#tree").onclick = e => {
      const tg = e.target.closest("[data-tog]"); const row = e.target.closest(".trow"); if (!row) return;
      const key = row.dataset.key, kind = row.dataset.kind;
      if (tg && !tg.classList.contains("ph")){ bankOpen.has(key) ? bankOpen.delete(key) : bankOpen.add(key); return render(); }
      let list;
      if (kind==="all") list = TOPICS.map((_,i)=>i);
      else if (kind==="topic") list = [+key.slice(1)];
      else if (kind==="node") list = NODES[+key.slice(1)].topics;
      else { const [a,b] = key.slice(1).split("_").map(Number); list = NODES[a].kids[b].topics; }
      const on = triState(list)==="on"; list.forEach(i => on ? SEL.delete(i) : SEL.add(i)); selSave(); render();
    };
    $("#expAll").onclick = () => { NODES.forEach((n,ni)=>{ bankOpen.add("n"+ni); if (!n.leaf) n.kids.forEach((_,ci)=>bankOpen.add("n"+ni+"_"+ci)); }); render(); };
    $("#colAll").onclick = () => { bankOpen.clear(); render(); };
    $$("#fseg button").forEach(b => b.onclick = () => { bankFilter = b.dataset.f; render(); });
    $$("#mseg button").forEach(b => b.onclick = () => { bankMode = b.dataset.m; render(); });
    $$("[data-n]").forEach(b => b.onclick = () => { bankCount = Math.max(1, bankCount + +b.dataset.n); render(); });
    const info = () => { const c = Math.min(bankCount, pool.length); $("#sinfo").innerHTML = `<b>${c}</b> question${c===1?"":"s"} · ${SEL.size} of ${TOPICS.length} topics selected · ${bankMode==="tutor"?"Tutor mode":"Timed exam ("+fmtTime(c*72000)+")"}`; $("#start").disabled = !c; return c; };
    info();
    $("#num").oninput = e => { const v = parseInt(e.target.value); if (v > 0){ bankCount = v; info(); } };
    $("#shuf").onchange = e => { bankShuffle = e.target.checked; };
    $("#start").onclick = () => {
      let ids = bankShuffle ? shuffle(pool) : pool.slice().sort((a,b)=>QMAP[a].ti-QMAP[b].ti);
      ids = ids.slice(0, Math.min(bankCount, pool.length)); if (!ids.length) return;
      const names = NODES.filter(n=>triState(n.topics)!=="").map(n=>n.label);
      const name = (SEL.size===TOPICS.length ? "All categories" : names.slice(0,2).join(", ") + (names.length>2?` +${names.length-2}`:"")) + ({all:"",new:" · unanswered",no:" · incorrect",flag:" · flagged"}[bankFilter]);
      newSession({qids:ids, mode:bankMode, name, limit: bankMode==="exam" ? ids.length*72 : 0});
    };
  };
  render();
}

/* ================= MOCK EXAM ================= */
function Mock(el){
  let n = 50;
  const render = () => {
    const ids = allIds();
    el.innerHTML = `<div class="page"><div class="ph"><div><h1>Mock exam</h1><p>A timed paper drawn from the whole bank, AKT-style: 72 seconds per question, no feedback until you submit.</p></div></div>
      <div class="grid g3">${[[25,"Short paper"],[50,"Half paper"],[100,"Full paper"]].map(([k,t])=>`<button class="card stat" data-k="${k}" style="text-align:left;cursor:pointer;${n===k?"border-color:var(--brand);box-shadow:0 0 0 3px var(--brand-soft)":""}">
        <div class="lbl">${t}</div><div class="val">${k} Qs</div><div class="sub">${fmtTime(k*72000)} time limit</div></button>`).join("")}</div>
      <div class="card mt2"><div class="bd">
        <p class="mb0" style="margin-top:0"><b>How it works:</b> questions are spread across every specialty in proportion to the bank. You can flag questions, eliminate options and move freely between questions. When time runs out, the exam submits automatically and you get a full breakdown with explanations.</p>
        <div class="row mt2"><button class="btn lg" id="go">${icon("play",16)} Start ${n}-question mock</button><span class="small muted">${ids.length} questions in the bank</span></div>
      </div></div></div>`;
    $$("[data-k]").forEach(b => b.onclick = () => { n = +b.dataset.k; render(); });
    $("#go").onclick = () => {
      const by = {}; ids.forEach(id => (by[QMAP[id].specialty] = by[QMAP[id].specialty] || []).push(id));
      let pick = []; Object.values(by).forEach(arr => pick.push(...shuffle(arr).slice(0, Math.round(n*arr.length/ids.length))));
      pick = shuffle(pick); if (pick.length < n) pick.push(...shuffle(ids.filter(i=>!pick.includes(i))).slice(0, n-pick.length));
      pick = pick.slice(0, n);
      newSession({qids:pick, mode:"exam", name:`Mock exam (${pick.length} Qs)`, limit:pick.length*72});
    };
  };
  render();
}

/* ================= SESSION ================= */
let showPal = window.innerWidth > 1020;
function Session(el, id){
  const s = getSession(id); if (!s || !s.qids.length) return go("#/dashboard");
  if (s.cur >= s.qids.length) s.cur = s.qids.length-1;
  const reveal = qid => !!s.resp[qid] && (s.mode==="tutor" || s.done);
  const tick = () => {
    if (document.hidden || s.done) return;
    s.elapsed += 1000; const qid = s.qids[s.cur]; if (!s.resp[qid] || s.mode==="exam") s.qt[qid] = (s.qt[qid]||0) + 1000;
    const t = $("#timer"); if (t){ if (s.mode==="exam" && s.limit){ const left = s.limit*1000 - s.elapsed; t.textContent = fmtTime(left); t.classList.toggle("low", left < 5*60000); if (left <= 0) return finish(true); } else t.textContent = fmtTime(s.elapsed); }
    if (s.elapsed % 5000 === 0){ s.updated = Date.now(); save(); }
  };
  const finish = (auto) => {
    if (s.mode==="exam" && !s.done){ s.qids.forEach(qid => { if (s.sel[qid]!==undefined && !s.resp[qid]){ const k = s.sel[qid]; s.resp[qid] = {k, ok: record(qid, k, s.qt[qid]||0)}; } }); }
    s.done = true; s.updated = Date.now(); save(true); if (auto) toast("Time's up – exam submitted"); go("#/results/"+s.id);
  };
  const submit = () => { const qid = s.qids[s.cur]; const k = s.sel[qid]; if (k===undefined || s.resp[qid]) return; s.resp[qid] = {k, ok: record(qid, k, s.qt[qid]||0)}; s.updated = Date.now(); save(); draw(); };
  const move = d => { const n = s.cur + d; if (n<0) return; if (n>=s.qids.length){ if (s.done) return go("#/results/"+s.id); if (s.mode==="tutor" && s.qids.every(q=>s.resp[q])) return finish(); return confirmFinish(); } s.cur = n; save(); draw(); window.scrollTo(0,0); };
  const confirmFinish = () => { const un = s.qids.filter(q=>s.mode==="exam" ? s.sel[q]===undefined : !s.resp[q]).length, fl = s.qids.filter(q=>s.flags[q]).length;
    modal(`<h3 style="margin:0 0 8px">${s.mode==="exam"?"Submit exam?":"Finish session?"}</h3><p class="muted" style="margin-top:0">${un?`<b>${un}</b> unanswered. `:"All questions answered. "}${fl?`<b>${fl}</b> flagged for review.`:""}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="no">Keep going</button><button class="btn" id="yes">Submit</button></div>`,
      m => { $("#no",m).onclick = () => m.remove(); $("#yes",m).onclick = () => { m.remove(); finish(); }; }); };
  const draw = () => {
    const qid = s.qids[s.cur], q = QMAP[qid], ord = s.orders[qid] || [...q.options.keys()], rv = reveal(qid), r = s.resp[qid];
    const sel = r ? r.k : s.sel[qid], struck = new Set(s.struck[qid]||[]);
    const hist = (DB.qs[qid] && DB.qs[qid].a) || [], topicSt = statsFor(TOPICS[q.ti].qids);
    const flagged = !!(DB.qs[qid] && DB.qs[qid].f);
    const answered = s.qids.filter(x => s.mode==="exam" && !s.done ? s.sel[x]!==undefined : s.resp[x]).length;
    const isLast = s.cur === s.qids.length-1;
    let nextLabel = "Next", nextCls = "btn";
    if (s.mode==="tutor" && !s.done){ if (!rv) { nextLabel = "Submit answer"; } else if (isLast) nextLabel = "Finish & see results"; }
    if (s.mode==="exam" && !s.done && isLast) nextLabel = "Submit exam";
    if (s.done && isLast) nextLabel = "Back to results";
    const palCls = x => { const cl = []; if (x===s.cur) cl.push("cur"); if (DB.qs[s.qids[x]] && DB.qs[s.qids[x]].f) cl.push("fl"); const rr = s.resp[s.qids[x]];
      if (rr && (s.mode==="tutor"||s.done)) cl.push(rr.ok?"ok":"no"); else if (s.sel[s.qids[x]]!==undefined && s.mode==="exam") cl.push("ans"); return cl.join(" "); };
    el.innerHTML = `
      <div class="qbar"><div class="in">
        <a class="btn sm ghost" href="${s.done?"#/results/"+s.id:"#/dashboard"}">${icon("left",16)} ${s.done?"Results":"Save & exit"}</a>
        <div class="grow ttl">${esc(s.name)} <span class="faint">· ${s.mode==="exam"?(s.done?"Exam review":"Timed exam"):"Tutor"}</span></div>
        <span class="small muted" style="white-space:nowrap">Q <b>${s.cur+1}</b> / ${s.qids.length}</span>
        ${s.done?"":`<span class="timer" id="timer">${s.mode==="exam"&&s.limit?fmtTime(s.limit*1000-s.elapsed):fmtTime(s.elapsed)}</span>`}
        <button class="iconbtn ${flagged?"on":""}" id="flag" title="Flag for review (F)">${icon("flag")}</button>
        <button class="iconbtn" id="palT" title="Question navigator">${icon("grid")}</button>
      </div><div class="prog"><i style="width:${pct(answered, s.qids.length)}%"></i></div></div>
      <div class="qwrap ${showPal?"":"nopal"}">
        <div>
          <div class="card qcard">
            <div class="qmeta"><span class="chip">Question ${s.cur+1}</span>
              ${rv?`<span class="chip brand">${esc(lab(q.specialty))} › ${esc(q.topic)}</span>`:`<span class="chip">${esc(lab(q.specialty))}</span>`}
              ${hist.length && !rv ? `<span class="chip">Seen ${hist.length}×</span>`:""}
              ${rv ? `<span class="chip ${r.ok?"good":"bad"}" style="margin-left:auto;font-weight:700">${r.ok?"✓ Correct":"✗ Incorrect"}</span>`:""}</div>
            <p class="stem">${esc(q.stem)}</p>
            <p class="lead">${esc(q.lead)}</p>
            <div id="opts">${ord.map((oi,k) => {
              let cls = "opt"; if (rv){ cls += " locked"; if (oi===q.answer) cls += " ok"; else if (oi===sel) cls += " no"; } else { if (oi===sel) cls += " sel"; if (struck.has(oi)) cls += " struck"; }
              if (s.done && !rv) cls += " locked";
              const why = rv && oi!==q.answer && q.why && q.why[oi] ? `<span class="why">${esc(q.why[oi])}</span>` : "";
              const tag = rv && oi===q.answer ? `<span class="tagc">Correct answer</span>` : rv && oi===sel ? `<span class="tagc">Your answer</span>` : "";
              return `<div class="${cls}" data-oi="${oi}" role="button" tabindex="0"><span class="lt">${L[k]}</span><span class="tx">${esc(q.options[oi])}${tag?"<br>"+tag:""}${why}</span>
                ${!rv && !s.done ? `<button class="strike" data-strike="${oi}" title="Eliminate option (right-click)">${icon("x",14)}</button>`:""}</div>`; }).join("")}</div>
            ${s.done && !s.resp[qid] ? `<div class="verdict bad">Not answered<small>The correct answer is ${L[ord.indexOf(q.answer)]}.</small></div>` : ""}
            <div class="qactions">
              <button class="btn ghost" id="prev" ${s.cur?"":"disabled"}>${icon("left",16)} Previous</button>
              <div class="grow"></div>
              ${s.mode==="exam"&&!s.done&&!isLast?`<button class="btn ghost" id="fin">Submit exam</button>`:""}
              <button class="${nextCls}" id="next" ${s.mode==="tutor"&&!s.done&&!rv&&sel===undefined?"disabled":""}>${nextLabel} ${icon("right",16)}</button>
            </div>
          </div>
          ${rv || (s.done) ? explainHtml(q, ord, r, hist) : ""}
        </div>
        ${showPal?`<div class="card pal"><div class="row" style="margin-bottom:10px"><b style="font-size:14px">Navigator</b><span class="right tiny muted">${answered}/${s.qids.length}</span></div>
          <div class="grid5">${s.qids.map((_,x)=>`<button class="${palCls(x)}" data-go="${x}">${x+1}</button>`).join("")}</div>
          <div class="keys"><kbd>A</kbd>–<kbd>E</kbd> choose · <kbd>Enter</kbd> ${s.mode==="tutor"?"submit / next":"next"} · <kbd>←</kbd><kbd>→</kbd> move · <kbd>F</kbd> flag · right-click an option to eliminate it</div>
          ${s.mode==="exam"&&!s.done?`<button class="btn ghost sm mt" style="width:100%" id="fin2">Submit exam</button>`:""}</div>`:""}
      </div>`;
    $("#opts").addEventListener("click", e => {
      const sb = e.target.closest("[data-strike]"); if (sb){ e.stopPropagation(); toggleStrike(+sb.dataset.strike); return; }
      const o = e.target.closest(".opt"); if (!o || rv || s.done) return; s.sel[qid] = +o.dataset.oi; s.updated = Date.now(); save(); draw();
    });
    $("#opts").addEventListener("dblclick", e => { if (s.mode==="tutor" && !rv && e.target.closest(".opt")) submit(); });
    $("#opts").addEventListener("contextmenu", e => { const o = e.target.closest(".opt"); if (!o || rv || s.done) return; e.preventDefault(); toggleStrike(+o.dataset.oi); });
    $("#prev").onclick = () => move(-1);
    $("#next").onclick = () => { if (s.mode==="tutor" && !s.done && !rv) return submit(); move(1); };
    $("#flag").onclick = toggleFlag;
    $("#palT").onclick = () => { showPal = !showPal; draw(); };
    $$("[data-go]").forEach(b => b.onclick = () => { s.cur = +b.dataset.go; save(); draw(); });
    ["#fin","#fin2"].forEach(x => { const b = $(x); if (b) b.onclick = confirmFinish; });
    const nt = $("#note"); if (nt) nt.oninput = () => { const st = DB.qs[qid] || (DB.qs[qid] = {a:[]}); st.n = nt.value; save(); };
  };
  const toggleStrike = oi => { const qid = s.qids[s.cur]; const a = new Set(s.struck[qid]||[]); a.has(oi) ? a.delete(oi) : a.add(oi); s.struck[qid] = [...a]; if (s.sel[qid]===oi && a.has(oi)) delete s.sel[qid]; save(); draw(); };
  const toggleFlag = () => { const qid = s.qids[s.cur]; const st = DB.qs[qid] || (DB.qs[qid] = {a:[]}); st.f = !st.f; s.flags[qid] = st.f; save(); draw(); };
  keyHandler = e => {
    if (e.target.matches("input,textarea") || e.metaKey || e.ctrlKey || $(".modal")) return;
    const qid = s.qids[s.cur], ord = s.orders[qid], k = e.key.toUpperCase();
    const idx = "ABCDE".indexOf(k) >= 0 ? "ABCDE".indexOf(k) : "12345".indexOf(e.key);
    if (idx >= 0 && idx < ord.length && !reveal(qid) && !s.done){ s.sel[qid] = ord[idx]; save(); draw(); }
    else if (e.key==="Enter"){ e.preventDefault(); $("#next") && !$("#next").disabled && $("#next").click(); }
    else if (e.key==="ArrowRight") move(1);
    else if (e.key==="ArrowLeft") move(-1);
    else if (k==="F") toggleFlag();
  };
  document.addEventListener("keydown", keyHandler);
  draw();
  if (!s.done) timer = setInterval(tick, 1000);
}
function explainHtml(q, ord, r, hist){
  const correct = hist.filter(a=>a[2]).length;
  const v = r ? `<div class="verdict ${r.ok?"good":"bad"}"><span style="font-size:22px">${r.ok?"✓":"✗"}</span><div>${r.ok?"Correct":"Incorrect"} — the answer is ${L[ord.indexOf(q.answer)]}
      <small>${hist.length?`You've answered this question ${hist.length} time${hist.length>1?"s":""} (${correct} correct).`:""}</small></div></div>` : "";
  const note = (DB.qs[q.id] && DB.qs[q.id].n) || "";
  return `<div class="card qcard mt expl">${v}
    <h3 style="margin-top:0">Explanation</h3><ul>${q.explain.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    ${q.key?`<div class="keypt"><b>Key point</b>${esc(q.key)}</div>`:""}
    <div class="src">Source: ${esc(q.ref||"")}</div>
    <div class="notes"><h3>Your notes</h3><textarea class="input" id="note" placeholder="Add a note to remember for this question…">${esc(note)}</textarea></div>
  </div>`;
}

/* ================= RESULTS ================= */
function Results(el, id){
  const s = getSession(id); if (!s) return go("#/dashboard");
  const sc = sessionScore(s), p = pct(sc.c, sc.n);
  const by = {}; s.qids.forEach(qid => { const q = QMAP[qid]; const k = q.ti; by[k] = by[k] || {c:0, n:0}; by[k].n++; if (s.resp[qid] && s.resp[qid].ok) by[k].c++; });
  const bySpec = {}; s.qids.forEach(qid => { const sp = QMAP[qid].specialty; bySpec[sp] = bySpec[sp] || {c:0,n:0}; bySpec[sp].n++; if (s.resp[qid] && s.resp[qid].ok) bySpec[sp].c++; });
  const wrong = s.qids.filter(q=>!s.resp[q] || !s.resp[q].ok);
  el.innerHTML = `<div class="page">
    <div class="ph"><div><h1>${esc(s.name)}</h1><p>${s.mode==="exam"?"Timed exam":"Tutor session"} · ${new Date(s.created).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</p></div>
      <div class="row wrap">${wrong.length?`<button class="btn soft" id="redo">Retry ${wrong.length} incorrect</button>`:""}<a class="btn" href="#/bank">New session</a></div></div>
    <div class="grid g4">
      <div class="card stat row" style="gap:16px">${ring(sc.c, sc.n, colorFor(p), `<div><b>${p}%</b><span class="tiny muted">score</span></div>`)}</div>
      <div class="card stat"><div class="lbl">Correct</div><div class="val" style="color:var(--good)">${sc.c}</div><div class="sub">of ${sc.n} questions</div></div>
      <div class="card stat"><div class="lbl">Incorrect / skipped</div><div class="val" style="color:var(--bad)">${sc.n-sc.c}</div><div class="sub">${sc.n-sc.a} not answered</div></div>
      <div class="card stat"><div class="lbl">Time</div><div class="val">${fmtTime(s.elapsed)}</div><div class="sub">${sc.n?fmtTime(s.elapsed/sc.n):"–"} per question</div></div>
    </div>
    <div class="grid g2 mt2">
      <div class="card"><div class="hd"><h2>Questions</h2><span class="tiny muted">click to review</span></div><div class="bd" style="padding-top:8px"><table class="tbl"><thead><tr><th>#</th><th>Topic</th><th>Your answer</th><th>Time</th></tr></thead><tbody>
        ${s.qids.map((qid,x) => { const q = QMAP[qid], r = s.resp[qid], o = s.orders[qid]; return `<tr class="click" data-x="${x}"><td><span class="badge ${!r?"n":r.ok?"g":"r"}">${x+1}</span></td>
          <td><div style="font-weight:600">${esc(q.topic)}</div><div class="tiny muted">${esc(lab(q.specialty))}</div></td>
          <td>${r?`${L[o.indexOf(r.k)]}${r.ok?"":` <span class="faint">(ans ${L[o.indexOf(q.answer)]})</span>`}`:"–"}</td><td class="faint">${s.qt[qid]?fmtTime(s.qt[qid]):"–"}</td></tr>`; }).join("")}
      </tbody></table></div></div>
      <div>
        <div class="card"><div class="hd"><h2>By specialty</h2></div><div class="bd"><ul class="list">${Object.entries(bySpec).map(([sp,v])=>`<li><div class="grow" style="font-weight:600">${esc(lab(sp))}</div><div class="mini"><i style="width:${pct(v.c,v.n)}%;background:${colorFor(pct(v.c,v.n))}"></i></div><div class="pct">${v.c}/${v.n}</div></li>`).join("")}</ul></div></div>
        <div class="card mt2"><div class="hd"><h2>By topic</h2></div><div class="bd"><ul class="list">${Object.entries(by).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n).map(([k,v])=>`<li><span class="dot ${v.c===v.n?"g":v.c?"a":"r"}"></span><div class="grow small" style="min-width:0">${esc(TOPICS[k].topic)}</div><div class="pct small">${v.c}/${v.n}</div></li>`).join("")}</ul></div></div>
      </div>
    </div></div>`;
  $$("tr[data-x]").forEach(tr => tr.onclick = () => { s.cur = +tr.dataset.x; save(); go("#/session/"+s.id); });
  if (wrong.length) $("#redo").onclick = () => newSession({qids:shuffle(wrong), name:"Retry: "+s.name.replace(/^Retry: /,""), mode:"tutor"});
}

/* ================= REVIEW & SEARCH ================= */
function Review(el){
  const ids = allIds();
  const wrong = ids.filter(id=>status(id)==="no"), flagged = ids.filter(id=>DB.qs[id] && DB.qs[id].f), noted = ids.filter(id=>DB.qs[id] && DB.qs[id].n);
  el.innerHTML = `<div class="page"><div class="ph"><div><h1>Review &amp; search</h1><p>Revisit what you got wrong, what you flagged and your notes, or search the whole bank.</p></div></div>
    <div class="grid g3">
      ${[["no","Incorrect",wrong,"Questions whose last attempt was wrong","bad"],["flag","Flagged",flagged,"Questions you flagged for review","warn"],["note","With notes",noted,"Questions you've written notes on","brand"]].map(([k,t,a,d,c])=>`
      <div class="card stat"><div class="lbl">${t}</div><div class="val">${a.length}</div><div class="sub">${d}</div>
        <button class="btn sm ${a.length?"soft":"ghost"} mt" data-r="${k}" ${a.length?"":"disabled"}>Practise ${a.length?Math.min(a.length,40):""}</button></div>`).join("")}
    </div>
    <div class="card mt2"><div class="hd"><h2>Search the bank</h2></div><div class="bd">
      <div class="row"><span class="faint">${icon("search")}</span><input class="input" id="q" placeholder="Search stems, topics, options and explanations (e.g. 'thiamine', 'carpal tunnel')"></div>
      <ul class="list searchres mt" id="res"></ul></div></div>
    ${noted.length?`<div class="card mt2"><div class="hd"><h2>Your notes</h2></div><div class="bd"><ul class="list">${noted.map(id=>`<li class="searchres" data-id="${id}" style="cursor:pointer"><div class="grow"><div style="font-weight:600">${esc(QMAP[id].topic)}</div><div class="small muted">${esc(DB.qs[id].n)}</div></div></li>`).join("")}</ul></div></div>`:""}
  </div>`;
  const sets = {no:wrong, flag:flagged, note:noted};
  $$("[data-r]").forEach(b => b.onclick = () => { const a = shuffle(sets[b.dataset.r]).slice(0,40); newSession({qids:a, name:{no:"Review: incorrect",flag:"Review: flagged",note:"Review: noted"}[b.dataset.r]}); });
  const open = id => newSession({qids:[id], name:QMAP[id].topic});
  $$("li[data-id]").forEach(li => li.onclick = () => open(li.dataset.id));
  const res = $("#res"); let t = 0;
  $("#q").oninput = e => { clearTimeout(t); t = setTimeout(() => {
    const term = e.target.value.trim().toLowerCase(); if (term.length < 3){ res.innerHTML = ""; return; }
    const hits = QUESTIONS.filter(q => (q.topic+" "+q.stem+" "+q.options.join(" ")+" "+q.explain.join(" ")+" "+(q.key||"")).toLowerCase().includes(term)).slice(0, 40);
    res.innerHTML = hits.length ? hits.map(q => { const st = status(q.id); return `<li data-id="${q.id}" style="padding:10px 6px;border-radius:8px"><span class="dot ${st==="ok"?"g":st==="no"?"r":""}"></span><div class="grow" style="min-width:0"><div style="font-weight:600">${esc(q.topic)}</div><div class="tiny muted">${esc(lab(q.specialty))} · ${esc(q.stem.slice(0,110))}…</div></div></li>`; }).join("")
      + (hits.length>1?`<li style="border:0"><button class="btn sm soft" id="all">Practise all ${hits.length} results</button></li>`:"") : `<li class="muted">No matches.</li>`;
    $$("li[data-id]", res).forEach(li => li.onclick = () => open(li.dataset.id));
    const a = $("#all", res); if (a) a.onclick = () => newSession({qids:hits.map(q=>q.id), name:`Search: ${term}`});
  }, 200); };
}

/* ================= PERFORMANCE ================= */
function Performance(el){
  const ids = allIds(), st = statsFor(ids);
  const days = [...Array(30).keys()].reverse().map(i => { const d = new Date(); d.setDate(d.getDate()-i); const v = DB.days[dayKey(d)]; const a = Array.isArray(v)?v:[v||0,0]; return {d, n:a[0], c:a[1]}; });
  const maxN = Math.max(10, ...days.map(x=>x.n));
  const W = 600, H = 170, P = 24, bw = (W-P*2)/30;
  let bars = "", line = [], dots = "";
  days.forEach((x,i) => { const bx = P + i*bw; const bh = (x.n/maxN)*(H-P*2); bars += `<rect x="${bx+2}" y="${H-P-bh}" width="${bw-4}" height="${bh}" rx="2" fill="var(--brand-soft)"><title>${dayKey(x.d)}: ${x.n} answered</title></rect>`;
    if (x.n){ const y = P + (1 - x.c/x.n)*(H-P*2); line.push(`${bx+bw/2},${y}`); dots += `<circle cx="${bx+bw/2}" cy="${y}" r="3" fill="var(--brand)"><title>${dayKey(x.d)}: ${pct(x.c,x.n)}%</title></circle>`; } });
  const chart = `<svg class="chart" viewBox="0 0 ${W} ${H}">${[0,50,100].map(v=>{const y=P+(1-v/100)*(H-P*2);return `<line x1="${P}" x2="${W-P}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="0" y="${y+3}">${v}%</text>`;}).join("")}
    ${bars}${line.length>1?`<polyline points="${line.join(" ")}" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linejoin="round"/>`:""}${dots}
    <text x="${P}" y="${H-6}">${days[0].d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</text><text x="${W-P-30}" y="${H-6}">Today</text></svg>`;
  const ranked = topicRanking();
  const best = ranked.slice().sort((a,b)=>b.st.acc-a.st.acc || b.st.att-a.st.att).slice(0,8);
  const worst = ranked.slice().sort((a,b)=>a.st.acc-b.st.acc || b.st.att-a.st.att).slice(0,8);
  const trow = (x) => `<li><span class="dot ${x.st.acc>=70?"g":x.st.acc>=50?"a":"r"}"></span><div class="grow" style="min-width:0"><div class="small" style="font-weight:600">${esc(x.t.topic)}</div><div class="tiny muted">${esc(lab(x.t.spec))} · ${x.st.cor}/${x.st.att}</div></div><div class="pct small" style="color:${colorFor(x.st.acc)}">${x.st.acc}%</div></li>`;
  const specRows = NODES.flatMap(n => n.leaf ? [{l:n.label, t:n.topics, top:true}] : [{l:n.label, t:n.topics, top:true}, ...n.kids.map(k=>({l:k.label, t:k.topics}))]);
  el.innerHTML = `<div class="page"><div class="ph"><div><h1>Performance</h1><p>How you're doing across the bank, and where to focus next.</p></div></div>
    <div class="grid g4">
      <div class="card stat"><div class="lbl">Overall accuracy</div><div class="val" style="color:${st.att?colorFor(st.acc):"inherit"}">${st.att?st.acc+"%":"–"}</div><div class="sub">${st.cor} of ${st.att} attempts</div></div>
      <div class="card stat"><div class="lbl">Questions seen</div><div class="val">${st.seen}</div><div class="sub">${pct(st.seen,st.total)}% of ${st.total}</div></div>
      <div class="card stat"><div class="lbl">Current status</div><div class="val"><span style="color:var(--good)">${st.ok}</span> / <span style="color:var(--bad)">${st.no}</span></div><div class="sub">correct / incorrect (latest)</div></div>
      <div class="card stat"><div class="lbl">Streak</div><div class="val">🔥 ${streak()}</div><div class="sub">days in a row</div></div>
    </div>
    <div class="card mt2"><div class="hd"><h2>Last 30 days</h2><span class="tiny muted">bars: questions answered · line: accuracy</span></div><div class="bd">${chart}</div></div>
    <div class="card mt2"><div class="hd"><h2>By category</h2></div><div class="bd" style="padding-top:6px"><table class="tbl"><thead><tr><th>Category</th><th style="width:34%">Progress</th><th>Seen</th><th>Accuracy</th><th>Avg time</th></tr></thead><tbody>
      ${specRows.map(r => { const s2 = statsFor(r.t.flatMap(i=>TOPICS[i].qids)); return `<tr><td style="${r.top?"font-weight:700":"padding-left:26px"}">${esc(r.l)}</td><td>${stackBar(s2)}</td><td class="small">${s2.seen}/${s2.total}</td>
        <td><b style="color:${s2.att?colorFor(s2.acc):"var(--faint)"}">${s2.att?s2.acc+"%":"–"}</b></td><td class="small faint">${s2.avgMs?fmtTime(s2.avgMs):"–"}</td></tr>`; }).join("")}
    </tbody></table></div></div>
    <div class="grid g2 mt2">
      <div class="card"><div class="hd"><h2>Strongest topics</h2></div><div class="bd">${best.length?`<ul class="list">${best.map(trow).join("")}</ul>`:`<div class="empty">Answer at least 2 questions in a topic to see it here.</div>`}</div></div>
      <div class="card"><div class="hd"><h2>Needs work</h2>${worst.length?`<button class="btn sm soft" id="wk">Practise</button>`:""}</div><div class="bd">${worst.length?`<ul class="list">${worst.map(trow).join("")}</ul>`:`<div class="empty">Nothing yet.</div>`}</div></div>
    </div>
    <div class="card mt2"><div class="hd"><h2>Your data</h2></div><div class="bd row wrap">
      <span class="small muted grow">Progress is stored in this browser only. Export a backup to move it to another device.</span>
      <button class="btn ghost sm" id="exp">Export progress</button><label class="btn ghost sm" style="cursor:pointer">Import<input type="file" id="imp" accept="application/json" hidden></label>
      <button class="btn danger sm" id="reset">Reset all progress</button></div></div>
  </div>`;
  const wk = $("#wk"); if (wk) wk.onclick = () => newSession({qids:shuffle(worst.flatMap(w=>w.t.qids)).slice(0,30), name:"Focus: needs work"});
  $("#exp").onclick = () => { const b = new Blob([JSON.stringify(DB)], {type:"application/json"}); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `ukmla-progress-${dayKey()}.json`; a.click(); };
  $("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (d.v!==2) throw 0; DB = {...blank(), ...d}; save(true); toast("Progress imported"); route(); } catch(x){ toast("That file isn't a valid progress export"); } }); };
  $("#reset").onclick = () => modal(`<h3 style="margin:0 0 8px">Reset all progress?</h3><p class="muted" style="margin-top:0">This deletes your answers, sessions, flags and notes in this browser. It can't be undone.</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="n">Cancel</button><button class="btn danger" id="y">Reset</button></div>`,
    m => { $("#n",m).onclick = () => m.remove(); $("#y",m).onclick = () => { const th = DB.settings.theme; DB = blank(); DB.settings.theme = th; save(true); m.remove(); SEL = null; route(); }; });
}

/* ================= boot ================= */
function boot(){
  shell();
  $("#view").innerHTML = `<div class="page"><div class="card"><div class="bd">Loading questions…</div></div></div>`;
  fetch("q/manifest.json", {cache:"no-store"}).then(r=>r.json()).then(files => {
    const next = k => {
      if (k >= files.length){ buildIndex(); window.addEventListener("hashchange", route); return route(); }
      const sc = document.createElement("script"); sc.src = "q/"+files[k]+"?v="+Date.now(); sc.onload = () => next(k+1); sc.onerror = () => next(k+1); document.body.appendChild(sc);
    };
    next(0);
  }).catch(() => { $("#view").innerHTML = `<div class="page"><div class="card"><div class="bd">Could not load questions. Refresh to try again.</div></div></div>`; });
  window.addEventListener("beforeunload", () => save(true));
}
boot();
