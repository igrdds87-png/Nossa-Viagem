(() => {
'use strict';

/* =====================================================
   Nossa Viagem · João Pessoa
   Tudo fica salvo no aparelho (localStorage) e funciona offline.
   ===================================================== */

const KEY = 'nv_estado_v1';
const VERSION = '27';
const P = ['Igor', 'Júlia'];
const CATS = [
  ['transporte', 'Transporte', '🚌'], ['uber', 'Uber / Táxi', '🚗'], ['hospedagem', 'Hospedagem', '🏨'],
  ['comida', 'Alimentação', '🍲'], ['passeio', 'Passeios', '🏖️'], ['compras', 'Compras', '🛍️'],
  ['lembranca', 'Lembranças', '🎁'], ['saude', 'Saúde', '💊'], ['outros', 'Outros', '✨']
];
const CAT = Object.fromEntries(CATS.map(c => [c[0], { nome: c[1], emoji: c[2] }]));
const FORMAS = ['Dinheiro', 'Pix', 'Cartão'];
const TIPOS = [['voo', '✈️ Voo'], ['onibus', '🚌 Ônibus'], ['hotel', '🏨 Hospedagem'], ['carro', '🚗 Carro/Uber'], ['volta', '🏠 Volta'], ['outro', '📍 Outro']];
const ICON = { voo: '✈️', onibus: '🚌', hotel: '🏨', carro: '🚗', volta: '🏠', outro: '📍' };
const PACKCATS = ['Documentos', 'Eletrônicos', 'Roupas', 'Higiene', 'Saúde', 'Outros'];

/* ---------- utilitários ---------- */
const $ = s => document.querySelector(s);
/* localizadores por pessoa: o texto base é do Igor; no celular da Júlia vira o dela (só na tela) */
function per(s) {
  s = String(s ?? ''); const P = (S && S.pess) || {}, me = P[S && S.me], ig = P['Igor'];
  if (!me || !ig || S.me === 'Igor') return s;
  [['ida', 'c'], ['ida', 'e'], ['volta', 'c'], ['volta', 'e']].forEach(([k, f]) => { if (ig[k][f] && me[k][f]) s = s.split(ig[k][f]).join(me[k][f]); });
  return s;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const now = () => Date.now();
const live = a => (a || []).filter(x => !x.del);
const sum = a => a.reduce((s, x) => s + (Number(x.valor) || 0), 0);
const money = n => (Number(n) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const num = n => (Number(n) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = n => Math.max(0, Math.min(100, Math.round(n)));
function parseMoney(s) {
  if (typeof s === 'number') return s;
  s = String(s || '').replace(/[^\d,.-]/g, '');
  if (!s) return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return parseFloat(s) || 0;
}
const moneyIn = n => (n ? String(n).replace('.', ',') : '');
const pad = n => String(n).padStart(2, '0');
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const fmtD = s => { if (!s) return ''; const d = parseD(s); return `${WD[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const fmtS = s => { if (!s) return ''; const d = parseD(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const uberUrl = (q, lat, lng) => 'https://m.uber.com/ul/?action=setPillPickup&dropoff[formatted_address]=' + encodeURIComponent(q) + (lat && lng ? `&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}&dropoff[nickname]=${encodeURIComponent(String(q).split(',')[0])}` : '');
/* abre o lugar exato: link do Google Maps colado > coordenadas escolhidas > busca pelo texto */
const safeLink = s => /^https:\/\/[^\s"'<>`]+$/i.test(String(s || '').trim()) ? String(s).trim() : '';
const placeUrl = o => safeLink(o.mapsLink) ? esc(safeLink(o.mapsLink)) : (o.lat && o.lng ? `https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}` : mapsUrl(o.local));
const first = n => (n || '').split(' ')[0];


/* ---------- desenhos ---------- */
const CATCOLOR = { transporte: '#25B2AE', uber: '#FFC24B', hospedagem: '#FF6A55', comida: '#E4673D', passeio: '#3E9E69', compras: '#FF9DB0', lembranca: '#B79CFF', saude: '#7FD6CF', outros: '#9AA9B3' };
const av = (p, size = 36) => `<svg class="av ${p === 'Júlia' ? 'b' : ''}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="${esc(p)}"><use href="#av-${p === 'Júlia' ? 'julia' : 'igor'}"/></svg>`;
const empty = (msg, art = 'cactus') => `<div class="empty"><svg viewBox="${art === 'palm' ? '0 0 80 120' : '0 0 64 64'}"><use href="#${art === 'palm' ? 'palm' : 'art-' + art}"/></svg>${msg}</div>`;
const HERO = `<svg class="scene" viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="360" height="170" fill="#FFEBD0"/>
  <g stroke="#FFB43B" stroke-width="3.5" stroke-linecap="round">${[-70, -35, 0, 35, 70].map(a => `<line y1="-58" y2="-70" transform="translate(236 104) rotate(${a})"/>`).join('')}</g>
  <circle cx="236" cy="104" r="44" fill="#FFC24B" stroke="#17394B" stroke-width="2.4"/>
  <rect y="104" width="360" height="66" fill="#25B2AE"/>
  <path d="M0 104 H360" stroke="#17394B" stroke-width="2.4"/>
  <g class="hw" fill="none" stroke="#C6F0EA" stroke-width="2.6" stroke-linecap="round"><path d="M20 126 q10 -6 20 0 t20 0"/><path d="M270 140 q10 -6 20 0 t20 0"/><path d="M110 150 q10 -6 20 0 t20 0"/></g>
  <path d="M0 98 C24 92 54 92 76 100 C84 104 86 114 92 124 L96 170 H0Z" fill="#E4673D" stroke="#17394B" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M0 98 C24 92 54 92 76 100 L78 106 C54 99 24 100 0 106Z" fill="#46AE74"/>
  <path d="M40 38 L30 96 H40Z" fill="#FFFDF5" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
  <path d="M40 38 L50 96 H40Z" fill="#E8DFC8" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
  <rect x="36.5" y="30" width="7" height="9" rx="1.5" fill="#FFC24B" stroke="#17394B" stroke-width="1.8"/>
  <path d="M35 30 L40 24 L45 30Z" fill="#FF6A55" stroke="#17394B" stroke-width="1.8" stroke-linejoin="round"/>
  <g class="hb"><path d="M158 124 Q176 134 202 124 L198 118 L162 118Z" fill="#17394B" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
  <path d="M180 118 V76" stroke="#17394B" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M182 80 V116 H208Z" fill="#FF6A55" stroke="#17394B" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M178 90 V116 H162Z" fill="#FFF4DF" stroke="#17394B" stroke-width="2.2" stroke-linejoin="round"/></g>
  <g class="hp"><use href="#palm" x="300" y="52" width="56" height="84"/></g>
</svg>`;
const SPOTS = [
  ['🌅', 'Nascer do sol no Farol do Cabo Branco', 'Ponto mais oriental das Américas. No verão, o primeiro raio chega perto das 5h.', 'Farol do Cabo Branco, João Pessoa'],
  ['🏝️', 'Ponta do Seixas', 'Praia pequena entre falésias, melhor na maré baixa.', 'Ponta do Seixas, João Pessoa'],
  ['⛪', 'Centro Cultural São Francisco', 'No Centro Histórico, um dos lugares mais procurados da cidade.', 'Centro Cultural São Francisco, João Pessoa'],
  ['🏛️', 'Estação Cabo Branco', 'Projeto do Oscar Niemeyer, ao lado do farol.', 'Estação Cabo Branco Ciência Cultura e Artes, João Pessoa']
];
function skyTheme(on) { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = on ? '#FFF4DF' : '#9CCBE0'; }

/* ---------- estado ---------- */
let S = load();
const ui = { tab: 'home', day: null, mv: 'cat', mf: 'all', mc: null, bag: 'mala', step: 1 };

function seed() {
  const D = window.SEED, t = 0; // t=0: o que já está no aparelho ou na sala sempre vence o modelo
  let ord = 0;
  return {
    v: 1, sv: D.sv, t: now(), setup: false, me: null,
    trip: { ...D.trip, t },
    carry: { ...D.carry },
    carryT: { 'Igor': 0, 'Júlia': 0 },
    legs: D.legs.map(l => ({ t, ord: ord++, ...l })),
    days: D.days.map((d, i) => ({ t, n: i + 1, titulo: d.titulo, data: d.data, id: d.id, itens: d.itens.map((it, j) => ({ t, ord: j, done: false, ...it })) })),
    exp: [],
    pack: D.pack.map(([cat, label], i) => ({ id: 'P' + (i + 1), t, ord: i, cat, label, on: false })),
    res: (D.res || []).map(r => ({ t, ...r })),
    steps: (D.steps || []).map(x => ({ id: x.id, done: false, t }))
  };
}
function migrate(r) {
  const D = window.SEED; if (r.sv >= D.sv) return r;
  const n = seed(), tn = now(), keepL = new Set(n.legs.map(l => l.id)), keepD = new Set(n.days.map(d => d.id));
  const OLD_L = ['Voo até Recife', 'Noite em Recife', 'Ônibus Recife → João Pessoa', 'Hospedagem em João Pessoa', 'Volta para casa'], OLD_D = ['Macapá → Recife', 'Recife → João Pessoa'];
  (r.legs || []).forEach(l => { if (!keepL.has(l.id) && OLD_L.includes(l.titulo) && !l.del) { l.del = true; l.t = tn; } });
  (r.days || []).forEach(d => { if (!keepD.has(d.id) && OLD_D.includes(d.titulo) && !d.del) { d.del = true; d.t = tn; } });
  r.legs = mergeList(r.legs, n.legs); r.res = mergeList(r.res, n.res); r.steps = mergeList(r.steps, n.steps);
  r.days = r.days || [];
  n.days.forEach(nd => {
    const od = r.days.find(d => d.id === nd.id);
    if (!od) { r.days.push(nd); return; }
    if ((od.t || 0) < nd.t) { od.titulo = nd.titulo; od.data = nd.data; od.t = nd.t; }
    const ids = new Set(nd.itens.map(i => i.id));
    (od.itens || []).forEach(i => { if (/^D\d+[A-Z]\d+$/.test(i.id) && !ids.has(i.id) && !i.del) { i.del = true; i.t = tn; } });
    od.itens = mergeList(od.itens, nd.itens);
  });
  r.days.filter(d => !d.del).sort((a, b) => ((a.data || '9') + String(a.n).padStart(3, '0')).localeCompare((b.data || '9') + String(b.n).padStart(3, '0'))).forEach((d, i) => { if (d.n !== i + 1) { d.n = i + 1; d.t = tn; } });
  r.sv = D.sv; r.t = tn;
  try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { }
  return r;
}
function load() {
  try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) { r.carryT = r.carryT || { 'Igor': 0, 'Júlia': 0 }; if (r.carry) delete r.carry.t; return migrate(r); } } catch (e) { }
  return seed();
}
function save() { S.t = now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } Sync.dirty(); }
const touch = o => { o.t = now(); return o; };
function setCarry(p, v) { if ((S.carry[p] || 0) !== v) { S.carry[p] = v; S.carryT[p] = now(); } }

/* ---------- mesclar (sincronizar entre os dois celulares) ---------- */
function mergeList(a, b) {
  const m = new Map();
  [...(a || []), ...(b || [])].forEach(x => { const o = m.get(x.id); if (!o || (x.t || 0) > (o.t || 0)) m.set(x.id, x); });
  return [...m.values()];
}
/* limpa tudo que vem de fora (sincronização, código colado, link) */
function clean(v, k) {
  if (Array.isArray(v)) return v.map(x => clean(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([n]) => n !== '__proto__').map(([n, x]) => [n, clean(x, n)]));
  if (k === 'id' || k === 'tipo' || k === 'cat') return String(v ?? '').replace(/[^\w-]/g, '').slice(0, 40);
  if (k === 'mapsLink') return safeLink(v);
  if (k === 'lat' || k === 'lng') return v === '' || v == null ? '' : Number(v) || '';
  if (k === 'n' || k === 't' || k === 'ord') return Number(v) || 0;
  return v;
}
function mergeAll(o) {
  o = clean(o);
  if (o.pess && !S.pess) S.pess = o.pess;
  ['legs', 'exp', 'pack', 'res', 'steps'].forEach(k => { S[k] = mergeList(S[k], o[k]); });
  const dm = new Map();
  [...S.days, ...(o.days || [])].forEach(d => {
    const p = dm.get(d.id);
    if (!p) { dm.set(d.id, d); return; }
    const win = (d.t || 0) > (p.t || 0) ? d : p;
    dm.set(d.id, { ...win, itens: mergeList(p.itens, d.itens) });
  });
  S.days = [...dm.values()];
  if ((o.trip?.t || 0) > (S.trip.t || 0)) S.trip = o.trip;
  P.forEach(p => { if ((o.carryT?.[p] || 0) > (S.carryT[p] || 0)) { S.carry[p] = o.carry[p] || 0; S.carryT[p] = o.carryT[p]; } });
  save();
}
const exportCode = () => 'NV1.' + btoa(unescape(encodeURIComponent(JSON.stringify({ ...S, me: null }))));
function importCode(c) {
  c = String(c || '').trim();
  if (!c.startsWith('NV1.')) throw new Error('código inválido');
  mergeAll(JSON.parse(decodeURIComponent(escape(atob(c.slice(4))))));
}


/* ---------- sincronização automática entre os celulares (Supabase, criptografada ponta a ponta) ---------- */
const SB = { url: 'https://zkpettlxgvdubhdshgpk.supabase.co', key: 'sb_publishable_6gL1VQ6IXCndCfIWsDE6NQ_-gTB1pDk' };
let _quiet = false;
const Sync = (() => {
  const LK = 'nv_sala';
  let room = null; try { room = JSON.parse(localStorage.getItem(LK) || 'null'); } catch (e) { }
  let busy = false, again = false, tmr = null, poll = null, last = 0, err = '', lastToast = 0, p = null;
  const toB64 = buf => { let s = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  const u8 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const hex = a => [...a].map(x => x.toString(16).padStart(2, '0')).join('');
  const core = () => ({ v: 1, legs: S.legs, exp: S.exp, pack: S.pack, res: S.res, steps: S.steps, days: S.days, trip: S.trip, carry: S.carry, carryT: S.carryT, ...(S.pess ? { pess: S.pess } : {}) });
  const stable = v => Array.isArray(v) ? '[' + v.map(stable).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}' : JSON.stringify(v);
  const by = a => (a || []).slice().sort((x, y) => String(x.id).localeCompare(String(y.id)));
  const canon = o => stable({ ...o, legs: by(o.legs), exp: by(o.exp), pack: by(o.pack), res: by(o.res), steps: by(o.steps), days: by(o.days).map(d => ({ ...d, itens: by(d.itens) })) });
  const ck = () => crypto.subtle.importKey('raw', u8(room.k), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const enc = async o => { const iv = rnd(12); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await ck(), new TextEncoder().encode(JSON.stringify(o))); return toB64(iv) + '.' + toB64(ct); };
  const dec = async s => { const [a, b] = s.split('.'); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8(a) }, await ck(), u8(b)); return JSON.parse(new TextDecoder().decode(pt)); };
  const rpc = async (fn, body) => { const r = await fetch(SB.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw new Error(fn + ' ' + r.status); return r.json(); };
  const tick = () => { try { const e = document.getElementById('sync-st'); if (e) e.innerHTML = Sync.statusHtml(); } catch (x) { } };
  function onRemote() {
    if (!S.setup || !S.me) return;
    const sh = document.getElementById('sheet');
    if (sh && !sh.hidden) ui.stale = true; else render();
    if (Date.now() - lastToast > 15000) { lastToast = Date.now(); toast('🔄 Atualizado pelo outro celular'); }
  }
  async function run() {
    if (!room) return null;
    if (busy) { again = true; return p; }
    busy = true;
    p = (async () => {
      try {
        const rows = await rpc('nv_get', { p_id: room.id });
        let rem = null; if (rows && rows[0] && rows[0].dados) rem = await dec(rows[0].dados);
        let changed = false;
        if (rem) { const before = canon(core()); _quiet = true; try { mergeAll(rem); } finally { _quiet = false; } changed = canon(core()) !== before; }
        if (!rem || canon(rem) !== canon(core())) await rpc('nv_put', { p_id: room.id, p_dados: await enc(core()) });
        last = Date.now(); err = '';
        if (changed) onRemote();
      } catch (e) { err = String(e && e.message || e); }
      busy = false; tick();
      if (again) { again = false; setTimeout(run, 300); }
      return err;
    })();
    return p;
  }
  function start() {
    if (!room || poll) return;
    poll = setInterval(() => { if (!document.hidden && navigator.onLine !== false) run(); }, 4000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); });
    window.addEventListener('online', run);
    run();
  }
  const parse = c => { const m = /^NVS\.([0-9a-f]{32})\.([A-Za-z0-9_-]{22})$/.exec(String(c || '').trim()); return m ? { id: m[1], k: m[2] } : null; };
  return {
    on: () => !!room,
    code: () => room ? 'NVS.' + room.id + '.' + room.k : '',
    link: () => location.origin + location.pathname + '#sala=' + (room ? 'NVS.' + room.id + '.' + room.k : ''),
    dirty() { if (!room || _quiet) return; clearTimeout(tmr); tmr = setTimeout(run, 600); },
    start,
    now: run,
    async create() {
      room = { id: hex(rnd(16)), k: toB64(rnd(16)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
      localStorage.setItem(LK, JSON.stringify(room)); const e = await run();
      if (e) { room = null; localStorage.removeItem(LK); throw new Error(e); }
      start();
    },
    async join(c) {
      const r = parse(c); if (!r) throw new Error('código inválido');
      room = r; localStorage.setItem(LK, JSON.stringify(room)); const e = await run();
      if (e) { room = null; localStorage.removeItem(LK); throw new Error(e); }
      start();
    },
    leave() { room = null; clearInterval(poll); poll = null; localStorage.removeItem(LK); },
    statusHtml() {
      if (!room) return '';
      if (err) return '<span class="sy bad">● sem conexão, tentando de novo</span>';
      if (!last) return '<span class="sy">● conectando…</span>';
      const s = Math.round((Date.now() - last) / 1000);
      return `<span class="sy ok">● sincronizado${s < 8 ? ' agora' : ' há ' + (s < 60 ? s + ' s' : Math.round(s / 60) + ' min')}</span>`;
    }
  };
})();

/* ---------- cálculos ---------- */
const meP = () => S.me === 'Júlia' ? 'Júlia' : 'Igor', otherP = () => meP() === 'Igor' ? 'Júlia' : 'Igor';
const myExp = () => live(S.exp).filter(x => x.por === meP());
function calc() {
  const me = meP(), e = myExp(), out = e.filter(x => x.tipo === 'out'), inn = e.filter(x => x.tipo === 'in');
  const carry = S.carry[me] || 0, spent = sum(out), income = sum(inn), total = carry + income;
  // acerto: positivo = a outra pessoa me deve; negativo = eu devo a ela
  let igorTem = 0;
  live(S.exp).filter(x => x.tipo === 'out').forEach(x => {
    const v = Number(x.valor) || 0, outro = x.por === 'Igor' ? 'Júlia' : 'Igor';
    let deve = 0;
    if (x.para === 'ambos') deve = v / 2; else if (x.para === outro) deve = v;
    if (deve) igorTem += x.por === 'Igor' ? deve : -deve;
  });
  return { carry, income, spent, total, balance: total - spent, acerto: me === 'Igor' ? igorTem : -igorTem };
}
function spentByCat() {
  const m = {};
  myExp().filter(x => x.tipo === 'out').forEach(x => { m[x.cat] = (m[x.cat] || 0) + (Number(x.valor) || 0); });
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}
function legsSorted() {
  return live(S.legs).slice().sort((a, b) => {
    const ka = (a.data || '9999') + (a.hora || '99:99'), kb = (b.data || '9999') + (b.hora || '99:99');
    return ka === kb ? (a.ord || 0) - (b.ord || 0) : ka < kb ? -1 : 1;
  });
}
function tripStatus() {
  const ds = live(S.legs).map(l => l.data).filter(Boolean).sort();
  if (!ds.length) return 'Defina as datas da viagem';
  const start = parseD(ds[0]), end = parseD(ds[ds.length - 1]), t = new Date(); t.setHours(0, 0, 0, 0);
  const diff = Math.round((start - t) / 864e5);
  if (diff > 1) return `Faltam ${diff} dias`;
  if (diff === 1) return 'Falta 1 dia';
  if (t <= end) return `Em viagem · Dia ${Math.round((t - start) / 864e5) + 1} de ${Math.round((end - start) / 864e5) + 1}`;
  return 'Viagem concluída';
}
function daysToGo() {
  const ds = live(S.legs).map(l => l.data).filter(Boolean).sort();
  if (!ds.length) return null;
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return { n: Math.round((parseD(ds[0]) - t) / 864e5), d: ds[0] };
}
const waveD = (w, a) => { let d = 'M0 0'; for (let x = 0; x < w; x += a * 4) d += ` q ${a} -${a * .55} ${a * 2} 0 t ${a * 2} 0`; return d; };
function countdownHtml() {
  const c = daysToGo(); if (!c || c.n < 0) return '';   // passou o dia da ida: o card some
  const big = c.n === 0 ? 'Hoje!' : String(c.n);
  const top = c.n === 0 ? 'É dia de embarcar' : c.n === 1 ? 'Falta' : 'Faltam';
  const bot = c.n === 0 ? 'Boa viagem, Igor e Júlia 💛' : (c.n === 1 ? 'dia' : 'dias') + ' pra embarcar ✈️';
  return `<section class="cd" aria-label="Contagem regressiva">
  <svg class="cd-s" viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="cdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CD8EC"/><stop offset="1" stop-color="#FFE9C6"/></linearGradient></defs>
    <rect width="360" height="190" fill="url(#cdsky)"/>
    <g class="cd-sun"><g stroke="#FFB43B" stroke-width="3.2" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<line y1="-40" y2="-50" transform="translate(222 58) rotate(${a})"/>`).join('')}</g></g>
    <circle cx="222" cy="58" r="30" fill="#FFC24B" stroke="#17394B" stroke-width="2.2"/>
    <g class="cd-cl a" fill="#fff" opacity=".9"><circle cx="40" cy="38" r="9"/><circle cx="53" cy="33" r="12"/><circle cx="68" cy="39" r="9"/><rect x="31" y="38" width="46" height="9" rx="4.5"/></g>
    <g class="cd-cl b" fill="#fff" opacity=".75"><circle cx="190" cy="22" r="7"/><circle cx="201" cy="18" r="9"/><circle cx="213" cy="23" r="7"/><rect x="183" y="22" width="37" height="7" rx="3.5"/></g>
    <path d="M282 136 Q318 124 360 132 V156 Q320 164 282 150Z" fill="#F2D7A5" stroke="#17394B" stroke-width="2.2" stroke-linejoin="round"/>
    <g class="cd-palm"><use href="#palm" x="296" y="54" width="54" height="81"/></g>
    <g class="cd-gull"><path d="M0 0 q6 -7 12 0 q6 -7 12 0" fill="none" stroke="#17394B" stroke-width="2" stroke-linecap="round"/></g>
    <rect y="130" width="360" height="60" fill="#25B2AE"/><path d="M0 130 H360" stroke="#17394B" stroke-width="2.2"/>
    <g class="cd-sail"><g class="cd-bob">
      <path d="M0 0 Q18 10 44 0 L40 -6 L4 -6Z" fill="#17394B" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 -6 V-48" stroke="#17394B" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 -44 V-8 H50Z" fill="#FF6A55" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 -34 V-8 H4Z" fill="#FFF4DF" stroke="#17394B" stroke-width="2" stroke-linejoin="round"/>
    </g></g>
    <g class="cd-w1"><path d="${waveD(720, 11)}" transform="translate(0 146)" fill="none" stroke="#C6F0EA" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="cd-w2"><path d="${waveD(720, 14)}" transform="translate(-30 164)" fill="none" stroke="#8FDAD3" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="cd-w1 slow"><path d="${waveD(720, 9)}" transform="translate(-10 180)" fill="none" stroke="#C6F0EA" stroke-width="2.2" stroke-linecap="round"/></g>
  </svg>
  <div class="cd-t"><small>${top}</small><b>${big}</b><span>${bot}</span></div>
  <div class="cd-d">${fmtD(c.d)}</div></section>`;
}
function routeText() {
  const chain = [S.trip.origem];
  legsSorted().filter(l => ['voo', 'onibus', 'carro'].includes(l.tipo)).forEach(l => { if (l.para) chain.push(l.para); });
  const out = [];
  chain.forEach(c => { if (c && out[out.length - 1] !== c) out.push(c); });
  return out.length > 1 ? out.map(esc).join(' → ') : esc(S.trip.destino);
}
function daysSorted() { return live(S.days).slice().sort((a, b) => a.n - b.n); }
function itemsOf(d) { return live(d.itens).slice().sort((a, b) => a.ord - b.ord); }
function nextItem() {
  for (const d of daysSorted()) { const it = itemsOf(d).find(i => !i.done); if (it) return { d, it }; }
  return null;
}

/* ---------- toast e sheet ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2000);
}
function closeSheet() { const s = $('#sheet'); s.hidden = true; s.innerHTML = ''; if (ui.stale) { ui.stale = false; render(); } }
function fieldHtml(f, vals) {
  const v = vals[f.k];
  if (f.type === 'hidden') return `<input type="hidden" name="${f.k}" value="${esc(v)}">`;
  let inner = '';
  if (f.type === 'seg' || f.type === 'chips') {
    inner = `<div class="chips">${f.opts.map(([val, lab]) => `<button type="button" data-k="${f.k}" data-v="${esc(val)}" class="${v === val ? 'on' : ''}">${esc(lab)}</button>`).join('')}</div>`;
  } else if (f.type === 'area') {
    inner = `<textarea name="${f.k}" placeholder="${esc(f.ph || '')}">${esc(v)}</textarea>`;
  } else if (f.type === 'money') {
    inner = `<input name="${f.k}" inputmode="decimal" autocomplete="off" placeholder="0,00" value="${esc(v)}">`;
  } else if (f.type === 'place') {
    inner = `<input name="${f.k}" autocomplete="off" placeholder="${esc(f.ph || '')}" value="${esc(v)}"><div class="sug" data-sug="${f.k}" hidden></div>`;
  } else {
    inner = `<input name="${f.k}" type="${f.type || 'text'}" placeholder="${esc(f.ph || '')}" autocomplete="off" value="${esc(v)}">`;
  }
  return `<div class="fld" data-f="${f.k}"><label>${esc(f.label)}</label>${inner}</div>`;
}
/* ----- busca de lugares (OpenStreetMap/Photon) + link do Google Maps ----- */
function wirePlaces(form, fields) {
  const pf = fields.find(f => f.type === 'place'); if (!pf) return;
  const inp = form.elements[pf.k], box = form.querySelector('[data-sug]'), lat = form.elements.lat, lng = form.elements.lng, link = form.elements.mapsLink;
  let tm, ctl;
  const label = p => [p.name, [p.street, p.housenumber].filter(Boolean).join(' '), p.district || p.suburb, p.city || p.county, p.state].filter(Boolean).join(', ');
  inp.addEventListener('input', () => {
    if (lat) { lat.value = ''; lng.value = ''; }
    clearTimeout(tm); const q = inp.value.trim();
    if (q.length < 3) { box.hidden = true; return; }
    tm = setTimeout(async () => {
      try {
        if (ctl) ctl.abort(); ctl = new AbortController();
        const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=5&lat=-7.115&lon=-34.86&lang=default`, { signal: ctl.signal });
        const js = await r.json();
        const rs = (js.features || []).map(f => ({ t: label(f.properties), lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0] })).filter(x => x.t);
        box.innerHTML = rs.length ? rs.map((x, k) => `<button type="button" data-sg="${k}">📍 ${esc(x.t)}</button>`).join('') + '<small>Sugestões do OpenStreetMap. Se não achar, cole o link do Google Maps abaixo.</small>' : '<small>Nada encontrado. Cole o link do Google Maps abaixo ou deixe o texto como está.</small>';
        box.hidden = false; box._rs = rs;
      } catch (e) { if (e.name !== 'AbortError') { box.innerHTML = '<small>Sem internet para buscar sugestões. Você pode digitar o endereço ou colar o link do Google Maps.</small>'; box.hidden = false; } }
    }, 380);
  });
  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-sg]'); if (!b) return;
    const x = box._rs[+b.dataset.sg]; inp.value = x.t; if (lat) { lat.value = x.lat; lng.value = x.lng; } box.hidden = true;
  });
  if (link) link.addEventListener('input', () => {
    const v = link.value.trim(), m = v.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || v.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/) || v.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (m && lat) { lat.value = m[1]; lng.value = m[2]; }
    const n = v.match(/\/place\/([^/@?]+)/);
    if (n && !inp.value.trim()) { try { inp.value = decodeURIComponent(n[1].replace(/\+/g, ' ')); } catch (e) { } }
  });
}
function openSheet({ title, fields, onSave, onDelete, saveLabel }) {
  const vals = {};
  fields.forEach(f => { vals[f.k] = f.value ?? ''; });
  const el = $('#sheet');
  el.hidden = false;
  el.innerHTML = `<div class="sh-bg" data-sh="close"></div>
  <form class="sh-p" novalidate><div class="sh-h"><b>${esc(title)}</b><button type="button" data-sh="close" aria-label="Fechar">✕</button></div>
  ${fields.map(f => fieldHtml(f, vals)).join('')}
  <div class="sh-f">${onDelete ? '<button type="button" class="btn danger" data-sh="del">Excluir</button>' : ''}<button class="btn primary" type="submit">${saveLabel || 'Salvar'}</button></div></form>`;
  const form = el.querySelector('form');
  const refresh = () => fields.forEach(f => {
    if (!f.only) return;
    const box = form.querySelector(`[data-f="${f.k}"]`);
    if (box) box.hidden = vals[f.only[0]] !== f.only[1];
  });
  refresh();
  form.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-k]');
    if (b) {
      vals[b.dataset.k] = b.dataset.v;
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      refresh(); return;
    }
    if (ev.target.closest('[data-sh="del"]')) { if (confirm('Excluir mesmo?')) { onDelete(); closeSheet(); } }
  });
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    fields.forEach(f => { if (!['seg', 'chips'].includes(f.type)) { const i = form.elements[f.k]; if (i) vals[f.k] = i.value; } });
    for (const f of fields) {
      if (f.req && (!f.only || vals[f.only[0]] === f.only[1]) && !String(vals[f.k]).trim()) { toast(`Preencha: ${f.label}`); form.elements[f.k]?.focus(); return; }
      if (f.type === 'money' && f.req && !parseMoney(vals[f.k])) { toast('Coloque um valor maior que zero'); form.elements[f.k]?.focus(); return; }
    }
    onSave(vals); closeSheet();
  });
  wirePlaces(form, fields);
  const firstIn = form.querySelector('input[name]:not([type=hidden])'); if (firstIn && !firstIn.value && fields[0]?.focus) firstIn.focus();
}

/* =====================================================
   TELAS
   ===================================================== */
function render() {
  if (!S.setup || !S.me) { renderSetup(); return; }
  $('#nav').hidden = false;
  $('#hello').textContent = `Oi, ${S.me}!`; $('#meav').innerHTML = av(S.me, 40);
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === ui.tab));
  const v = $('#view');
  const html = { home: viewHome, money: viewMoney, trip: viewTrip, dados: viewDados, bag: viewBag }[ui.tab]();
  v.innerHTML = html;
}

/* ----- primeira vez ----- */
function renderSetup() {
  $('#nav').hidden = true; $('#hello').textContent = ''; $('#meav').innerHTML = '';
  const v = $('#view');
  const mini = `<div class="hero mini">${HERO}</div>`;
  if (!S.me) {
    v.innerHTML = `<div class="setup">${mini}<h1>Quem é você?</h1><p>Assim cada gasto já vem com o seu nome.</p>
    <div class="who"><button data-act="who" data-p="Igor">${av('Igor', 76)}Igor</button><button data-act="who" data-p="Júlia">${av('Júlia', 76)}Júlia</button></div>
    <div class="ver">versão ${VERSION}</div></div>`;
    return;
  }
  v.innerHTML = `<div class="setup">${mini}<h1>Quanto você vai levar pra viagem, ${esc(S.me)}?</h1>
  <p>É o dinheiro que você leva para ${esc(S.trip.destino)}. Dá pra mudar depois nos ajustes.</p>
  <div class="fld"><label>Valor (R$)</label><input id="su-v" inputmode="decimal" placeholder="0,00" value="${moneyIn(S.carry[S.me])}"></div>
  <div class="total" id="su-t">${money(S.carry[S.me] || 0)}</div>
  <button class="btn primary" style="width:100%" data-act="setup-next">Começar</button>
  <button class="btn ghost" style="margin-top:10px" data-act="setup-back">← Não sou ${esc(S.me)}</button><div class="ver">versão ${VERSION}</div></div>`;
  $('#su-v').oninput = () => { $('#su-t').textContent = money(parseMoney($('#su-v').value)); };
}

/* ----- início ----- */
function viewHome() {
  const c = calc(), nx = nextItem(), cdh = countdownHtml();
  const usado = c.total ? pct(c.spent / c.total * 100) : 0;
  return `
  ${cdh || `<section class="hero">${HERO}</section>`}
  <div class="ttl"><h1>${esc(S.trip.destino)}</h1><p class="route">${routeText()}</p>${cdh ? '' : `<span class="stat">${esc(tripStatus())}</span>`}</div>

  ${stepperHtml()}

  <h2 class="sec">Meu dinheiro</h2>
  <div class="card" data-act="go-money" style="cursor:pointer">
    <div class="lbl">Ainda tenho</div>
    <div class="big ${c.balance < 0 ? 'neg' : ''}">${money(c.balance)}</div>
    <div class="track"><div class="fill ${usado >= 100 ? 'over' : ''}" style="width:${usado}%"></div></div>
    <div class="muted" style="font-size:.85rem;font-weight:700">Gastei ${money(c.spent)} de ${money(c.total)} · ${usado}%</div>
  </div>

  <h2 class="sec">Pra não perder em João Pessoa</h2>
  <div class="card">${SPOTS.map(p => `<div class="spot"><div class="em">${p[0]}</div><div><b>${esc(p[1])}</b><small>${esc(p[2])}</small><a class="btn sm" href="${mapsUrl(p[3])}" target="_blank" rel="noopener">📍 Ver no Maps</a></div></div>`).join('')}</div>`;
}
/* ----- passo a passo da ida + roteiro do dia ----- */
const stepDef = id => (window.SEED.steps || []).find(x => x.id === id);
const stepsList = () => (window.SEED.steps || []).map(d => ({ ...d, ...(S.steps || []).find(x => x.id === d.id) }));
const arrived = () => { const s = stepsList(); return s.length && s[s.length - 1].done; };
function todayDay() {
  const iso = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  return daysSorted().find(d => d.data === iso) || (nextItem() || {}).d || daysSorted()[0];
}
function stepperHtml() {
  const st = stepsList();
  if (!st.length || (arrived() && !ui.showSteps)) return dayListHtml();
  const cur = st.findIndex(x => !x.done), done = st.filter(x => x.done).length;
  return `<h2 class="sec">Passo a passo da ida <small>${done}/${st.length}</small></h2>
  <div class="card stp">${st.map((x, i) => `<div class="sp ${x.done ? 'ok' : i === cur ? 'now' : ''}">
    <button class="sp-d" data-act="step" data-id="${x.id}" aria-label="${x.done ? 'Desfazer' : 'Marcar'}">${x.done ? '✓' : i + 1}</button>
    <div class="sp-b"><b>${esc(x.titulo)}</b><small>${esc(per(x.sub))}</small>${i === cur ? `<button class="btn primary sm" data-act="step" data-id="${x.id}">✓ ${esc(x.btn)}</button>` : ''}</div></div>`).join('')}
  ${arrived() ? '<button class="btn ghost" data-act="steps-hide" style="margin-top:8px">Ver o roteiro de hoje</button>' : ''}</div>`;
}
function dayListHtml() {
  const d = todayDay(); if (!d) return '';
  const its = itemsOf(d), left = its.filter(i => !i.done).length;
  return `<h2 class="sec">Roteiro de hoje <small>Dia ${d.n}${d.data ? ' · ' + fmtS(d.data) : ''}</small></h2>
  <div class="card dl"><div class="dl-t">${esc(d.titulo || 'Dia ' + d.n)} <span class="muted">${left ? left + ' por fazer' : 'tudo feito 🎉'}</span></div>
  ${its.map(i => `<div class="dl-i ${i.done ? 'done' : ''}"><button class="ck" data-act="it-toggle" data-id="${i.id}">${i.done ? '✓' : ''}</button>
    <div class="dl-b" data-act="go-trip"><b>${esc(i.titulo)}</b><small>${i.hora ? esc(i.hora) : ''}${i.hora && i.local ? ' · ' : ''}${i.local ? esc(i.local.split(',')[0]) : ''}</small></div></div>`).join('') || '<div class="muted" style="padding:8px 0">Dia livre.</div>'}
  <div class="btns" style="margin-top:10px"><button class="btn" data-act="go-trip">Roteiro completo</button><button class="btn" data-act="steps-show">Ver passo a passo</button></div></div>`;
}

/* ----- aba Dados da viagem ----- */
function viewDados() {
  const legs = legsSorted(), cp = (v, t) => `<button class="copy" data-act="copy" data-v="${esc(v)}">${esc(t || v)} ⧉</button>`;
  const card = l => `<article class="card dd">
    <div class="dd-h"><span class="dd-i">${ICON[l.tipo] || '📍'}</span><div><b>${esc(l.titulo)}</b><small>${l.data ? fmtD(l.data) : 'data a definir'}${l.hora ? ' · ' + esc(l.hora) : ''}${l.cia ? ' · ' + esc(l.cia) : ''}</small></div>
      <button class="btn sm" data-act="leg-edit" data-id="${l.id}">Editar</button></div>
    ${l.codigo ? `<div class="dd-c"><span class="lbl">Localizador</span>${cp(per(l.codigo))}</div>` : ''}
    ${(l.id === 'L5' && S.me === 'Júlia' ? S.pess?.['Júlia']?.volta.e : per(l.eticket)) ? `<div class="dd-c"><span class="lbl">E-ticket</span>${cp(l.id === 'L5' && S.me === 'Júlia' ? S.pess?.['Júlia']?.volta.e : per(l.eticket))}</div>` : ''}
    ${(l.trechos || []).length ? `<div class="tr">${l.trechos.map(t => t.troca ? `<div class="tr-x">⇄ ${esc(t.troca)}</div>` : `<div class="tr-v"><div class="tr-r"><b>${esc(t.h1)}</b><span>${esc(t.de)}</span></div><div class="tr-m">${esc(t.voo)} · ${esc(t.dur)}</div><div class="tr-r"><b>${esc(t.h2)}</b><span>${esc(t.para)}</span></div></div>`).join('')}</div>` : ''}
    ${l.obs && !(l.trechos || []).length ? `<p class="muted dd-o">${esc(per(l.obs))}</p>` : ''}
    ${l.local ? `<div class="it-a"><a class="btn" href="${placeUrl(l)}" target="_blank" rel="noopener">📍 Maps</a><a class="btn" href="${uberUrl(l.local)}" target="_blank" rel="noopener">🚗 Uber</a></div>` : ''}
  </article>`;
  return `<h2 class="sec" style="margin-top:6px">Dados da viagem</h2>
  <p class="muted" style="margin:-4px 2px 14px;font-weight:600">${esc(S.trip.origem)} → ${esc(S.trip.destino)} · ${legs.filter(l => l.data).length ? fmtS(legs.filter(l => l.data)[0].data) + ' a ' + fmtS(legs.filter(l => l.data).slice(-1)[0].data) : ''} · 2 viajantes (Igor e Júlia)</p>
  ${legs.map(card).join('')}
  <button class="btn ghost" data-act="leg-new">+ Adicionar etapa</button>
  <h2 class="sec">No aeroporto</h2>
  <div class="card"><div class="spot"><div class="em">🪪</div><div><b>Documento oficial com foto</b><small>De cada um, para embarcar.</small></div></div>
  <div class="spot"><div class="em">🎫</div><div><b>Localizador e e-ticket</b><small>Copie nos cartões acima.</small></div></div>
  <div class="spot"><div class="em">🧳</div><div><b>Bagagem</b><small>Na volta (GOL, tarifa Light) a bagagem despachada não está incluída.</small></div></div></div>
  <h2 class="sec">Lembretes da viagem</h2>
  <div class="card">${(window.SEED.notas || []).map(n => `<div class="spot"><div class="em">📌</div><div><small style="margin:0;color:var(--ink);font-weight:600">${esc(n)}</small></div></div>`).join('')}</div>`;
}
function legHtml(l) {
  return `<article class="leg" data-act="leg-edit" data-id="${l.id}"><div class="dot">${ICON[l.tipo] || '📍'}</div><div class="leg-b">
    <b>${esc(l.titulo)}</b>
    ${(l.de || l.para) ? `<small>${esc(l.de)}${l.de && l.para ? ' → ' : ''}${esc(l.para)}</small>` : ''}
    <div class="meta">${l.data ? fmtD(l.data) : '<i>data a definir</i>'}${l.hora ? ' · ' + esc(l.hora) : ''}${l.cia ? ' · ' + esc(l.cia) : ''}</div>
    ${l.codigo ? `<button class="copy" data-act="copy" data-v="${esc(per(l.codigo))}">${esc(per(l.codigo))} ⧉</button>` : ''}
    ${l.obs ? `<p>${esc(per(l.obs))}</p>` : ''}</div></article>`;
}
function legForm(l) {
  const nova = !l;
  l = l || { tipo: 'voo', titulo: '', de: '', para: '', data: '', hora: '', cia: '', codigo: '', obs: '' };
  openSheet({
    title: nova ? 'Nova etapa' : 'Editar etapa',
    fields: [
      { k: 'tipo', label: 'Tipo', type: 'chips', opts: TIPOS, value: l.tipo },
      { k: 'titulo', label: 'Nome da etapa', req: true, value: l.titulo, ph: 'Ex.: Voo até Recife' },
      { k: 'de', label: 'Saída (de onde)', value: l.de },
      { k: 'para', label: 'Destino / local', value: l.para },
      { k: 'data', label: 'Data', type: 'date', value: l.data },
      { k: 'hora', label: 'Horário', type: 'time', value: l.hora },
      { k: 'cia', label: 'Companhia / hotel', value: l.cia, ph: 'Ex.: LATAM, Hotel X' },
      { k: 'codigo', label: 'Localizador / código', value: l.codigo },
      { k: 'obs', label: 'Observações', type: 'area', value: l.obs }
    ],
    onSave: v => {
      if (nova) S.legs.push({ id: uid(), ord: S.legs.length, ...v, t: now() });
      else Object.assign(l, v, { t: now() });
      save(); render();
    },
    onDelete: nova ? null : () => { l.del = true; touch(l); save(); render(); }
  });
}

/* ----- dinheiro ----- */
function viewMoney() {
  const c = calc();
  const usado = c.total ? pct(c.spent / c.total * 100) : 0;
  const cats = spentByCat(), totalGasto = c.spent || 1;
  let list = myExp().slice().sort((a, b) => (b.data || '').localeCompare(a.data || '') || (b.t || 0) - (a.t || 0));
  if (ui.mc) list = list.filter(x => x.cat === ui.mc);

  let acerto;
  const ou = otherP(), eu = meP();
  if (Math.abs(c.acerto) < 0.005) acerto = `<div class="acc"><div class="duo">${av(eu, 38)}🤝${av(ou, 38)}</div><div><b>Estamos quites</b><div class="muted" style="font-size:.85rem">Nada a acertar com ${ou === 'Júlia' ? 'a Júlia' : 'o Igor'}.</div></div></div>`;
  else if (c.acerto > 0) acerto = `<div class="acc"><div class="duo">${av(ou, 38)}→${av(eu, 38)}</div><div><b>${ou} me deve ${money(c.acerto)}</b><div class="muted" style="font-size:.85rem">Do que paguei dividido ou pra ${ou === 'Júlia' ? 'ela' : 'ele'}.</div></div></div>`;
  else acerto = `<div class="acc"><div class="duo">${av(eu, 38)}→${av(ou, 38)}</div><div><b>Devo ${money(-c.acerto)} ${ou === 'Júlia' ? 'à Júlia' : 'ao Igor'}</b><div class="muted" style="font-size:.85rem">Do que ${ou === 'Júlia' ? 'ela' : 'ele'} pagou dividido ou pra mim.</div></div></div>`;

  let porDia = '';
  if (ui.mv === 'dia') {
    const m = {};
    myExp().filter(x => x.tipo === 'out').forEach(x => { m[x.data || ''] = (m[x.data || ''] || 0) + (Number(x.valor) || 0); });
    const arr = Object.entries(m).sort((a, b) => b[0].localeCompare(a[0]));
    porDia = arr.length ? arr.map(([d, v]) => `<div class="bar-row"><div class="t"><span>${d ? fmtD(d) : 'Sem data'}</span><b>${money(v)}</b></div><div class="track"><div class="fill" style="width:${pct(v / Math.max(...arr.map(a => a[1])) * 100)}%"></div></div></div>`).join('') : empty('Ainda sem gastos.', 'palm');
  }
  const porCat = cats.length ? cats.map(([k, v]) => `<div class="bar-row"><div class="t"><span>${CAT[k]?.emoji || '✨'} ${esc(CAT[k]?.nome || k)}</span><b>${money(v)} <small class="muted">${pct(v / totalGasto * 100)}%</small></b></div><div class="track"><div class="fill" style="width:${pct(v / totalGasto * 100)}%;background:${CATCOLOR[k] || '#9AA9B3'}"></div></div></div>`).join('') : empty('Ainda sem gastos.', 'palm');

  // lista agrupada por dia
  let rows = '', last = null;
  list.forEach(x => {
    if (x.data !== last) {
      last = x.data;
      const tot = list.filter(y => y.data === x.data && y.tipo === 'out').reduce((s, y) => s + (Number(y.valor) || 0), 0);
      rows += `<div class="dayh"><span>${x.data ? fmtD(x.data) : 'Sem data'}</span><span>${tot ? 'gasto ' + money(tot) : ''}</span></div>`;
    }
    const cat = x.tipo === 'in' ? { emoji: '💵', nome: 'Entrada' } : (CAT[x.cat] || { emoji: '✨', nome: 'Outros' });
    rows += `<div class="row" data-act="exp-edit" data-id="${x.id}"><div class="ic">${cat.emoji}</div>
      <div class="rb"><b>${esc(x.titulo)}</b><small>${esc(cat.nome)} · ${x.tipo === 'in' ? 'entrada' : x.para === 'ambos' ? 'dividido' : x.para === x.por ? 'só pra mim' : 'pra ' + esc(x.para)}${x.forma ? ' · ' + esc(x.forma) : ''}</small></div>
      <div class="amt ${x.tipo}">${x.tipo === 'in' ? '+' : '−'} ${money(x.valor)}</div></div>`;
  });

  return `
  <div class="card">
    <div class="lbl">Ainda tenho</div>
    <div class="big ${c.balance < 0 ? 'neg' : ''}">${money(c.balance)}</div>
    <div class="track"><div class="fill ${usado >= 100 ? 'over' : ''}" style="width:${usado}%"></div></div>
    <div class="grid2" style="margin-top:12px">
      <div><div class="lbl">Levei${c.income ? ' + entradas' : ''}</div><b>${money(c.total)}</b></div>
      <div><div class="lbl">Gastei</div><b>${money(c.spent)}</b> <small class="muted">${usado}%</small></div>
    </div>
  </div>
  <div class="btns" style="margin-bottom:6px"><button class="btn primary" data-act="exp-new" data-t="out">− Registrar gasto</button><button class="btn" data-act="exp-new" data-t="in">+ Entrada</button></div>

  <h2 class="sec">Para onde foi o dinheiro</h2>
  <div class="seg"><button data-act="mv" data-v="cat" class="${ui.mv === 'cat' ? 'on' : ''}">Por categoria</button><button data-act="mv" data-v="dia" class="${ui.mv === 'dia' ? 'on' : ''}">Por dia</button></div>
  <div class="card">${ui.mv === 'cat' ? porCat : porDia}</div>

  <h2 class="sec">Entre nós dois</h2>
  <div class="card">${acerto}</div>

  <h2 class="sec">Meus lançamentos <small>${myExp().length}</small></h2>
  <div class="chips">
    ${CATS.map(c => `<button data-act="mc" data-v="${c[0]}" class="${ui.mc === c[0] ? 'on' : ''}">${c[2]} ${c[1]}</button>`).join('')}
  </div>
  <div class="card" style="padding:6px 14px">${rows || empty('Nenhum lançamento ainda.<br>Toque em “Registrar gasto”.')}</div>`;
}
function expForm(x, tipo, pre) {
  const nova = !x;
  x = x || { tipo: tipo || 'out', titulo: '', valor: 0, cat: 'comida', por: meP(), para: meP(), forma: 'Dinheiro', data: todayISO(), obs: '', ...(pre || {}) };
  openSheet({
    title: nova ? (x.tipo === 'in' ? 'Nova entrada' : 'Registrar gasto') : 'Editar lançamento',
    fields: [
      { k: 'tipo', label: 'Tipo', type: 'seg', opts: [['out', 'Saída (gasto)'], ['in', 'Entrada (receita)']], value: x.tipo },
      { k: 'valor', label: 'Valor (R$)', type: 'money', req: true, value: moneyIn(x.valor) },
      { k: 'titulo', label: 'Descrição', req: true, value: x.titulo, ph: 'Ex.: Almoço na praia' },
      { k: 'cat', label: 'Categoria', type: 'chips', opts: CATS.map(c => [c[0], c[2] + ' ' + c[1]]), value: x.cat, only: ['tipo', 'out'] },
      { k: 'para', label: 'Foi pra quem?', type: 'seg', opts: [[x.por, 'Só pra mim'], ['ambos', 'Divide com ' + (x.por === 'Igor' ? 'a Júlia' : 'o Igor')], [x.por === 'Igor' ? 'Júlia' : 'Igor', 'Foi pra ' + (x.por === 'Igor' ? 'ela' : 'ele')]], value: x.para, only: ['tipo', 'out'] },
      { k: 'forma', label: 'Forma de pagamento', type: 'chips', opts: FORMAS.map(f => [f, f]), value: x.forma, only: ['tipo', 'out'] },
      { k: 'data', label: 'Data', type: 'date', value: x.data },
      { k: 'obs', label: 'Observação', type: 'area', value: x.obs }
    ],
    onSave: v => {
      const o = { ...v, valor: parseMoney(v.valor), por: x.por };
      if (o.tipo === 'in') { o.cat = 'entrada'; o.para = x.por; o.forma = ''; }
      if (nova) S.exp.push({ id: uid(), ...o, t: now() }); else Object.assign(x, o, { t: now() });
      save(); render(); toast(nova ? 'Lançado ✔' : 'Atualizado ✔');
    },
    onDelete: nova ? null : () => { x.del = true; touch(x); save(); render(); }
  });
}

/* ----- roteiro ----- */
function viewTrip() {
  const days = daysSorted();
  if (!days.length) return `${empty('Nenhum dia ainda.')}<button class="btn ghost" data-act="day-new">+ Adicionar dia</button>`;
  if (!ui.day || !days.find(d => d.id === ui.day)) ui.day = days[0].id;
  const d = days.find(x => x.id === ui.day), items = itemsOf(d);
  const prev = items.reduce((s, i) => s + (Number(i.custo) || 0), 0);
  const done = items.filter(i => i.done).length;
  return `
  <div class="days">${days.map(x => `<button data-act="day-sel" data-id="${x.id}" class="${x.id === ui.day ? 'on' : ''}"><b>Dia ${x.n}</b><small>${x.data ? fmtS(x.data) : '—'}</small></button>`).join('')}
    <button class="add" data-act="day-new">+ Dia</button></div>
  <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
    <div><h2 style="font-size:1.3rem">${esc(d.titulo || 'Dia ' + d.n)}</h2>
    <div class="muted" style="font-size:.85rem;margin-top:3px">${d.data ? fmtD(d.data) + ' · ' : ''}${done}/${items.length} feitos${prev ? ' · previsto ' + money(prev) : ''}</div></div>
    <button class="btn sm" data-act="day-edit" data-id="${d.id}">Editar dia</button></div></div>
  ${items.map((i, idx) => itHtml(i, idx, items.length)).join('') || empty('Dia livre. Adicione o primeiro item.', 'palm')}
  <button class="btn ghost" data-act="it-new">+ Adicionar item</button>`;
}
function itHtml(i, idx, n) {
  const c = CAT[i.cat];
  return `<article class="it ${i.done ? 'done' : ''}"><button class="ck" data-act="it-toggle" data-id="${i.id}">${i.done ? '✓' : ''}</button><div class="it-b">
    <div class="it-t">${esc(i.titulo)}</div>
    <div class="it-m">${i.hora ? `<span class="badge a">🕒 ${esc(i.hora)}</span>` : ''}${c ? `<span class="badge">${c.emoji} ${esc(c.nome)}</span>` : ''}${i.custo ? `<span class="badge">previsto ${money(i.custo)}</span>` : ''}</div>
    ${i.local ? `<p>📍 ${esc(i.local)}${i.lat ? ' ✓' : ''}</p>` : ''}${i.obs ? `<p>${esc(per(i.obs))}</p>` : ''}
    <div class="it-a">
      ${(i.local || i.mapsLink) ? `<a class="btn" href="${placeUrl(i)}" target="_blank" rel="noopener">Maps</a><a class="btn" href="${uberUrl(i.local || 'destino', i.lat, i.lng)}" target="_blank" rel="noopener">Uber</a>` : ''}
      <button class="btn" data-act="it-exp" data-id="${i.id}">💸 Gasto</button>
      <button class="btn" data-act="it-edit" data-id="${i.id}">Editar</button>
      ${idx > 0 ? `<button class="btn" data-act="it-up" data-id="${i.id}">↑</button>` : ''}${idx < n - 1 ? `<button class="btn" data-act="it-down" data-id="${i.id}">↓</button>` : ''}
    </div></div></article>`;
}
const curDay = () => daysSorted().find(d => d.id === ui.day);
function findItem(id) { for (const d of S.days) { const i = (d.itens || []).find(x => x.id === id); if (i) return { d, i }; } return null; }
function itForm(it) {
  const nova = !it, d = curDay();
  it = it || { titulo: '', hora: '', local: '', cat: 'passeio', custo: 0, obs: '', lat: '', lng: '', mapsLink: '' };
  openSheet({
    title: nova ? 'Novo item' : 'Editar item',
    fields: [
      { k: 'titulo', label: 'O que vamos fazer', req: true, value: it.titulo },
      { k: 'hora', label: 'Horário', value: it.hora, ph: 'Ex.: 09:00 ou Manhã' },
      { k: 'local', label: 'Lugar', type: 'place', value: it.local, ph: 'Digite o nome do lugar e escolha na lista' },
      { k: 'mapsLink', label: 'Ou cole o link do Google Maps', value: it.mapsLink || '', ph: 'https://maps.app.goo.gl/...' },
      { k: 'lat', type: 'hidden', value: it.lat || '' }, { k: 'lng', type: 'hidden', value: it.lng || '' },
      { k: 'cat', label: 'Categoria', type: 'chips', opts: CATS.map(c => [c[0], c[2] + ' ' + c[1]]), value: it.cat },
      { k: 'custo', label: 'Valor previsto (R$)', type: 'money', value: moneyIn(it.custo) },
      { k: 'obs', label: 'Observação', type: 'area', value: it.obs }
    ],
    onSave: v => {
      const o = { ...v, custo: parseMoney(v.custo), lat: v.lat ? Number(v.lat) : '', lng: v.lng ? Number(v.lng) : '' };
      if (nova) { d.itens.push({ id: uid(), ord: d.itens.length, done: false, ...o, t: now() }); }
      else Object.assign(it, o, { t: now() });
      touch(d); save(); render();
    },
    onDelete: nova ? null : () => { it.del = true; touch(it); touch(d); save(); render(); }
  });
}
function dayForm(d) {
  const nova = !d;
  openSheet({
    title: nova ? 'Novo dia' : 'Editar dia',
    fields: [
      { k: 'titulo', label: 'Título do dia', value: d ? d.titulo : '', ph: 'Ex.: Praia de Tambaú' },
      { k: 'data', label: 'Data', type: 'date', value: d ? d.data : '' }
    ],
    onSave: v => {
      if (nova) { const n = Math.max(0, ...S.days.map(x => x.n)) + 1; const nd = { id: uid(), n, t: now(), ...v, itens: [] }; S.days.push(nd); ui.day = nd.id; }
      else Object.assign(d, v, { t: now() });
      save(); render();
    },
    onDelete: nova ? null : () => { d.del = true; touch(d); ui.day = null; save(); render(); }
  });
}

/* ----- mala e reservas ----- */
function viewBag() {
  const seg = `<div class="seg"><button data-act="bag" data-v="mala" class="${ui.bag === 'mala' ? 'on' : ''}">🧳 Mala</button><button data-act="bag" data-v="res" class="${ui.bag === 'res' ? 'on' : ''}">🎟️ Reservas</button></div>`;
  if (ui.bag === 'res') {
    const r = live(S.res);
    return seg + (r.map(x => `<article class="card res"><div style="display:flex;justify-content:space-between;gap:8px"><h3>${esc(x.titulo)}</h3><button class="btn sm" data-act="res-edit" data-id="${x.id}">Editar</button></div>
      ${x.codigo ? `<div class="code">${esc(per(x.codigo))}</div><button class="copy" data-act="copy" data-v="${esc(per(x.codigo))}">Copiar código ⧉</button>` : ''}
      ${(x.data || x.hora) ? `<div style="margin-top:8px;color:var(--amber)">${x.data ? fmtD(x.data) : ''}${x.hora ? ' · ' + esc(x.hora) : ''}</div>` : ''}
      ${x.end ? `<p class="muted" style="margin:6px 0 0">📍 ${esc(x.end)}</p><div class="it-a"><a class="btn" href="${mapsUrl(x.end)}" target="_blank" rel="noopener">Maps</a><a class="btn" href="${uberUrl(x.end)}" target="_blank" rel="noopener">Uber</a></div>` : ''}
      ${x.obs ? `<p class="muted" style="margin:8px 0 0">${esc(per(x.obs))}</p>` : ''}</article>`).join('') || empty('Guarde aqui códigos de reserva, hotel e passagens.<br>Tudo fica disponível offline.'))
      + `<button class="btn ghost" data-act="res-new">+ Nova reserva</button>`;
  }
  const items = live(S.pack), done = items.filter(i => i.on).length, p = items.length ? pct(done / items.length * 100) : 0;
  const groups = PACKCATS.map(c => [c, items.filter(i => i.cat === c).sort((a, b) => a.ord - b.ord)]).filter(g => g[1].length);
  return seg + `<div class="card"><div style="display:flex;justify-content:space-between"><b>Checklist da mala</b><span class="muted">${done}/${items.length} · ${p}%</span></div><div class="track"><div class="fill" style="width:${p}%"></div></div></div>`
    + groups.map(([c, arr]) => `<h2 class="sec">${esc(c)}</h2><div class="card" style="padding:4px 14px">${arr.map(i => `<div class="pk ${i.on ? 'on' : ''}"><button class="ck ${i.on ? 'on' : ''}" data-act="pk-toggle" data-id="${i.id}">${i.on ? '✓' : ''}</button><span class="pk-l">${esc(i.label)}</span><button class="x" data-act="pk-del" data-id="${i.id}" aria-label="Remover">✕</button></div>`).join('')}</div>`).join('')
    + `<h2 class="sec">Adicionar item</h2><div class="card"><div class="add-row"><input id="pk-l" placeholder="Ex.: Biquíni"><button class="btn primary" data-act="pk-add">Adicionar</button></div>
    <div class="fld" style="margin:10px 0 0"><select id="pk-c">${PACKCATS.map(c => `<option>${c}</option>`).join('')}</select></div></div>
    <button class="btn ghost" data-act="pk-reset">Recolocar itens básicos que faltam</button>`;
}
function resForm(r) {
  const nova = !r;
  r = r || { titulo: '', codigo: '', data: '', hora: '', end: '', obs: '' };
  openSheet({
    title: nova ? 'Nova reserva' : 'Editar reserva',
    fields: [
      { k: 'titulo', label: 'Título', req: true, value: r.titulo, ph: 'Ex.: Hotel em João Pessoa' },
      { k: 'codigo', label: 'Código da reserva', value: r.codigo },
      { k: 'data', label: 'Data', type: 'date', value: r.data },
      { k: 'hora', label: 'Horário', type: 'time', value: r.hora },
      { k: 'end', label: 'Endereço', value: r.end },
      { k: 'obs', label: 'Observações', type: 'area', value: r.obs }
    ],
    onSave: v => { if (nova) S.res.push({ id: uid(), ...v, t: now() }); else Object.assign(r, v, { t: now() }); save(); render(); },
    onDelete: nova ? null : () => { r.del = true; touch(r); save(); render(); }
  });
}

/* ----- ajustes ----- */
function openSettings() {
  const el = $('#sheet'); el.hidden = false;
  el.innerHTML = `<div class="sh-bg" data-sh="close"></div><div class="sh-p" id="st">
  <div class="sh-h"><b>Ajustes</b><button type="button" data-sh="close">✕</button></div>

  <div class="sh-sec">Quem está usando</div>
  <div class="chips" style="margin:0 0 4px;padding:0"><button data-act="me" data-p="Igor" class="${S.me === 'Igor' ? 'on' : ''}">${av('Igor', 24)} Igor</button><button data-act="me" data-p="Júlia" class="${S.me === 'Júlia' ? 'on' : ''}">${av('Júlia', 24)} Júlia</button></div>

  <div class="sh-sec">Dinheiro que eu levei</div>
  <div class="fld"><input id="st-i" inputmode="decimal" value="${moneyIn(S.carry[meP()])}"></div>

  <div class="sh-sec">A viagem</div>
  <div class="fld"><label>Origem</label><input id="st-o" value="${esc(S.trip.origem)}"></div>
  <div class="fld"><label>Destino</label><input id="st-d" value="${esc(S.trip.destino)}"></div>
  <button class="btn primary" style="width:100%" data-act="st-save">Salvar ajustes</button>

  <div class="sh-sec">Sincronizar os dois celulares</div>
  ${Sync.on() ? `<p class="sh-note" id="sync-st" style="margin:0 0 8px">${Sync.statusHtml()}</p>
  <p class="sh-note">Tudo que um fizer (passo da viagem, roteiro, mala, gastos) aparece no outro celular sozinho. Os dados vão criptografados.</p>
  <div class="btns"><button class="btn" data-act="sync-wa">Mandar código pelo WhatsApp</button><button class="btn" data-act="sync-code">Copiar código</button></div>
  <div class="btns" style="margin-top:8px"><button class="btn" data-act="sync-now">Sincronizar agora</button><button class="btn danger" data-act="sync-off">Desligar</button></div>`
  : `<p class="sh-note">Ligue uma vez no primeiro celular e entre com o código no outro. Depois disso os dois se atualizam sozinhos.</p>
  <div class="btns"><button class="btn primary" data-act="sync-on">Ligar sincronização</button></div>
  <div class="fld" style="margin-top:10px"><label>Já tenho um código</label><input id="sync-c" placeholder="Cole aqui (começa com NVS.)" autocapitalize="off" autocomplete="off"><button class="btn" style="width:100%;margin-top:8px" data-act="sync-join">Entrar com o código</button></div>`}
  <details class="sync-man"><summary>Juntar manualmente (plano B)</summary>
  <div class="btns" style="margin-top:8px"><button class="btn" data-act="sync-copy">Copiar meu código</button><button class="btn" data-act="sync-paste">Colar código</button></div>
  <div class="fld" id="sync-box" hidden style="margin-top:10px"><textarea id="sync-t" placeholder="Cole o código aqui (começa com NV1.)"></textarea><button class="btn primary" style="width:100%;margin-top:8px" data-act="sync-go">Juntar dados</button></div></details>

  <div class="sh-sec">Outros</div>
  <div class="btns"><button class="btn" data-act="intro">Rever a abertura</button><button class="btn danger" data-act="reset">Zerar tudo</button></div>
  <p class="sh-note" style="margin-top:14px">Versão ${VERSION}. Para instalar: no iPhone, abra no Safari → Compartilhar → “Adicionar à Tela de Início”. No Android, menu do Chrome → “Instalar app”.</p>
  </div>`;
}

/* =====================================================
   EVENTOS
   ===================================================== */
document.addEventListener('click', ev => {
  const sh = ev.target.closest('[data-sh="close"]');
  if (sh) { closeSheet(); return; }
  const tab = ev.target.closest('#nav button[data-tab]');
  if (tab) { ui.tab = tab.dataset.tab; render(); window.scrollTo(0, 0); return; }
  const a = ev.target.closest('[data-act]');
  if (!a) return;
  const id = a.dataset.id, act = a.dataset.act;
  const go = fn => { fn(); save(); render(); };

  switch (act) {
    case 'settings': openSettings(); break;
    case 'music': Music.toggle(); break;
    case 'step': go(() => { const x = S.steps.find(s => s.id === id); if (x) { x.done = !x.done; touch(x); if (x.done && id === (window.SEED.steps.slice(-1)[0] || {}).id) ui.showSteps = false; } }); break;
    case 'steps-hide': ui.showSteps = false; render(); break;
    case 'steps-show': ui.showSteps = true; render(); break;
    case 'go-money': ui.tab = 'money'; render(); window.scrollTo(0, 0); break;
    case 'go-trip': ui.tab = 'trip'; render(); window.scrollTo(0, 0); break;
    case 'copy': navigator.clipboard?.writeText(a.dataset.v).then(() => toast('Copiado ✔')).catch(() => toast('Não consegui copiar')); break;
    case 'setup-next': setCarry(S.me, parseMoney($('#su-v').value)); S.setup = true; save(); render(); window.scrollTo(0, 0); break;
    case 'setup-back': S.me = null; save(); render(); break;
    case 'who': S.me = a.dataset.p; save(); render(); break;
    case 'me': S.me = a.dataset.p; save(); openSettings(); render(); break;
    case 'st-save':
      setCarry(meP(), parseMoney($('#st-i').value));
      S.trip.origem = $('#st-o').value.trim(); S.trip.destino = $('#st-d').value.trim() || 'João Pessoa'; touch(S.trip);
      save(); closeSheet(); render(); toast('Salvo ✔'); break;
    case 'sync-copy': {
      const c = exportCode();
      if (navigator.share) navigator.share({ title: 'Nossa Viagem', text: c }).catch(() => { });
      else navigator.clipboard?.writeText(c).then(() => toast('Código copiado ✔'));
      if (!navigator.share) break; break;
    }
    case 'sync-on': a.disabled = true; Sync.create().then(() => { openSettings(); toast('Sincronização ligada ✔'); }).catch(e => { a.disabled = false; toast('Não consegui ligar: ' + e.message); }); break;
    case 'sync-join': { const btn = a; btn.disabled = true; Sync.join($('#sync-c').value).then(() => { closeSheet(); render(); toast('Sincronizado ✔'); }).catch(e => { btn.disabled = false; toast(e.message === 'código inválido' ? 'Código inválido' : 'Não consegui entrar: ' + e.message); }); break; }
    case 'sync-off': if (confirm('Desligar a sincronização só neste celular? Os dados daqui continuam salvos.')) { Sync.leave(); openSettings(); toast('Sincronização desligada'); } break;
    case 'sync-now': Sync.now().then(() => { const e = $('#sync-st'); if (e) e.innerHTML = Sync.statusHtml(); toast('Sincronizado ✔'); }); break;
    case 'sync-code': navigator.clipboard?.writeText(Sync.code()).then(() => toast('Código copiado ✔')).catch(() => toast('Não deu pra copiar')); break;
    case 'sync-wa': window.open('https://wa.me/?text=' + encodeURIComponent('Nosso app da viagem 🌴\nAbre as Configurações (⚙️) → Sincronizar → "Já tenho um código" e cola isto:\n\n' + Sync.code()), '_blank'); break;
    case 'sync-paste': $('#sync-box').hidden = false; break;
    case 'sync-go':
      try { importCode($('#sync-t').value); closeSheet(); render(); toast('Dados juntados ✔'); } catch (e) { toast('Código inválido'); }
      break;
    case 'intro': closeSheet(); runIntro(); break;
    case 'reset': if (confirm('Apagar TUDO deste celular e começar do zero?')) { localStorage.removeItem(KEY); S = seed(); closeSheet(); render(); } break;

    case 'leg-new': legForm(); break;
    case 'leg-edit': legForm(S.legs.find(l => l.id === id)); break;

    case 'mv': ui.mv = a.dataset.v; render(); break;
    case 'mf': ui.mf = a.dataset.v; render(); break;
    case 'mc': ui.mc = ui.mc === a.dataset.v ? null : a.dataset.v; render(); break;
    case 'exp-new': expForm(null, a.dataset.t); break;
    case 'exp-edit': expForm(S.exp.find(x => x.id === id)); break;

    case 'day-sel': ui.day = id; render(); break;
    case 'day-new': dayForm(); break;
    case 'day-edit': dayForm(S.days.find(d => d.id === id)); break;
    case 'it-new': itForm(); break;
    case 'it-edit': itForm(findItem(id).i); break;
    case 'it-toggle': go(() => { const f = findItem(id); f.i.done = !f.i.done; touch(f.i); touch(f.d); }); break;
    case 'it-exp': { const f = findItem(id); expForm(null, 'out', { titulo: f.i.titulo, valor: f.i.custo || 0, cat: f.i.cat || 'outros' }); break; }
    case 'it-up': case 'it-down': go(() => {
      const f = findItem(id), arr = itemsOf(f.d), i = arr.findIndex(x => x.id === id), j = act === 'it-up' ? i - 1 : i + 1;
      if (j < 0 || j >= arr.length) return;
      arr.splice(j, 0, arr.splice(i, 1)[0]); arr.forEach((x, k) => { x.ord = k; touch(x); }); touch(f.d);
    }); break;

    case 'bag': ui.bag = a.dataset.v; render(); break;
    case 'pk-toggle': go(() => { const p = S.pack.find(x => x.id === id); p.on = !p.on; touch(p); }); break;
    case 'pk-del': go(() => { const p = S.pack.find(x => x.id === id); p.del = true; touch(p); }); break;
    case 'pk-add': {
      const l = $('#pk-l').value.trim(); if (!l) { toast('Escreva o item'); break; }
      go(() => S.pack.push({ id: uid(), t: now(), ord: S.pack.length, cat: $('#pk-c').value, label: l, on: false })); break;
    }
    case 'pk-reset': go(() => {
      const have = new Set(live(S.pack).map(x => x.label));
      window.SEED.pack.forEach(([cat, label]) => { if (!have.has(label)) S.pack.push({ id: uid(), t: now(), ord: S.pack.length, cat, label, on: false }); });
    }); toast('Lista atualizada'); break;
    case 'res-new': resForm(); break;
    case 'res-edit': resForm(S.res.find(r => r.id === id)); break;
  }
});

/* =====================================================
   MUSIQUINHA (sintetizada na hora: baião/xote instrumental)
   ===================================================== */
const Music = (() => {
  let ctx, master, noise, timer, step = 0, next = 0, on = false;
  /* baião em Sol mixolídio (com o 4º grau elevado, "escala nordestina"), trio sanfona + zabumba + triângulo, 108 bpm, compasso 2/4 em semicolcheias */
  const S = 60 / 108 / 4, mf = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [[55, 59, 62], [55, 59, 62], [53, 57, 60], [55, 59, 62], [55, 59, 62], [52, 55, 60], [50, 54, 57], [55, 59, 62]];
  const ROOT = [43, 43, 41, 43, 43, 48, 50, 43], FIFTH = [50, 50, 48, 50, 50, 43, 45, 50];
  const MEL1 = [[[0, 74, 2], [2, 71, 2], [4, 67, 1], [5, 71, 1], [6, 74, 2]], [[0, 79, 3], [3, 76, 1], [4, 74, 2], [6, 71, 2]], [[0, 72, 2], [2, 69, 2], [4, 77, 2], [6, 76, 1], [7, 72, 1]], [[0, 74, 2], [2, 71, 1], [3, 69, 1], [4, 71, 2], [6, 67, 2]],
    [[0, 79, 2], [2, 76, 2], [4, 74, 1], [5, 76, 1], [6, 79, 2]], [[0, 76, 2], [2, 72, 2], [4, 79, 1], [5, 76, 1], [6, 72, 2]], [[0, 74, 1], [1, 73, 1], [2, 74, 2], [4, 78, 2], [6, 76, 1], [7, 74, 1]], [[0, 71, 2], [2, 67, 2], [4, 67, 3]]];
  const MEL2 = [[[0, 79, 2], [2, 76, 1], [3, 74, 1], [4, 76, 2], [6, 79, 2]], [[0, 81, 2], [2, 79, 2], [4, 76, 2], [6, 74, 2]], [[0, 77, 2], [2, 76, 1], [3, 77, 1], [4, 81, 2], [6, 77, 2]], [[0, 79, 3], [3, 74, 1], [4, 71, 2], [6, 74, 2]],
    [[0, 76, 1], [1, 74, 1], [2, 71, 2], [4, 74, 2], [6, 76, 2]], [[0, 79, 2], [2, 76, 2], [4, 72, 2], [6, 76, 2]], [[0, 74, 2], [2, 78, 2], [4, 81, 2], [6, 78, 2]], [[0, 79, 3], [3, 74, 1], [4, 67, 4]]];
  const PCG = [7, 9, 11, 0, 2, 4, 5], PCD = [2, 4, 6, 7, 9, 11, 0];
  const third = (n, PC) => { const k = PC.indexOf(n % 12); if (k < 0) return 0; const t = PC[(k + 5) % 7]; let m = n - 1; while (m % 12 !== t) m--; return m; };
  /* faixa B: xote em Ré mixolídio, 96 bpm, mais cantado e arrastado */
  const CHB = [[50, 54, 57], [50, 54, 57], [55, 59, 62], [50, 54, 57], [50, 54, 57], [48, 52, 55], [55, 59, 62], [50, 54, 57]];
  const ROOTB = [38, 38, 43, 38, 38, 48, 43, 38], FIFTHB = [45, 45, 50, 45, 45, 43, 50, 45];
  const MELB1 = [[[0, 81, 3], [3, 78, 1], [4, 76, 2], [6, 74, 2]], [[0, 78, 2], [2, 76, 1], [3, 74, 1], [4, 76, 4]], [[0, 79, 3], [3, 78, 1], [4, 74, 2], [6, 71, 2]], [[0, 74, 2], [2, 78, 2], [4, 81, 3], [7, 78, 1]],
    [[0, 83, 2], [2, 81, 2], [4, 78, 2], [6, 76, 2]], [[0, 76, 2], [2, 72, 2], [4, 79, 3], [7, 76, 1]], [[0, 74, 2], [2, 71, 2], [4, 79, 2], [6, 74, 2]], [[0, 78, 2], [2, 74, 2], [4, 74, 4]]];
  const MELB2 = [[[0, 83, 2], [2, 81, 2], [4, 78, 2], [6, 81, 2]], [[0, 83, 3], [3, 81, 1], [4, 78, 4]], [[0, 79, 2], [2, 83, 2], [4, 79, 2], [6, 78, 2]], [[0, 76, 2], [2, 78, 2], [4, 74, 4]],
    [[0, 78, 1], [1, 81, 1], [2, 83, 2], [4, 81, 2], [6, 78, 2]], [[0, 79, 2], [2, 76, 2], [4, 72, 2], [6, 76, 2]], [[0, 74, 1], [1, 76, 1], [2, 79, 2], [4, 83, 2], [6, 79, 2]], [[0, 81, 2], [2, 78, 2], [4, 74, 4]]];
  /* playlist: cada faixa dura ~1 minuto; ao acabar passa para a outra */
  const TR = [
    { S: 60 / 108 / 4, bars: 52, ch: CH, root: ROOT, fifth: FIFTH, mel: [MEL1, MEL2], pc: PCG, xote: false },
    { S: 60 / 96 / 4, bars: 48, ch: CHB, root: ROOTB, fifth: FIFTHB, mel: [MELB1, MELB2], pc: PCD, xote: true }
  ];
  let ti = 0, ts = 0;
  const sust = (g, t, d, v, a = 0.035) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v * 0.85, t + Math.max(a + 0.01, d - 0.07)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  const decay = (g, t, a, d, v) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  function reed(m, t, d, v, bright) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = bright || 3000; lp.Q.value = 0.8;
    const pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1500; pk.gain.value = 6; pk.Q.value = 1.1;
    const g = ctx.createGain(); sust(g, t, d, v);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.4; lg.gain.value = 8; lfo.connect(lg);
    [[-13, 'sawtooth'], [0, 'square'], [13, 'sawtooth']].forEach(([c, w], k) => { const o = ctx.createOscillator(); o.type = w; o.frequency.value = mf(m); o.detune.value = c; lg.connect(o.detune);
      const og = ctx.createGain(); og.gain.value = w === 'square' ? 0.45 : 0.7; o.connect(og); og.connect(lp); o.start(t); o.stop(t + d + 0.05); });
    lfo.start(t + 0.12); lfo.stop(t + d + 0.05); lp.connect(pk); pk.connect(g); g.connect(master);
  }
  function fife(m, t, d, v) { const g = ctx.createGain(); sust(g, t, d, v, 0.06); const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mf(m + 12); const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = mf(m + 12); const g2 = ctx.createGain(); g2.gain.value = 0.25;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5; lg.gain.value = 10; lfo.connect(lg); lg.connect(o.detune); o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + d + 0.05); }); }
  function grave(t, v) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.18); decay(g, t, 0.004, 0.3, v); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.32); }
  function agudo(t, v) { const s = ctx.createBufferSource(); s.buffer = noise; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 0.9; const g = ctx.createGain(); decay(g, t, 0.002, 0.09, v); s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + 0.1);
    const o = ctx.createOscillator(), g2 = ctx.createGain(); o.frequency.value = 230; decay(g2, t, 0.002, 0.07, v * 0.6); o.connect(g2); g2.connect(master); o.start(t); o.stop(t + 0.08); }
  function tri(t, v, open) { const g = ctx.createGain(); decay(g, t, 0.002, open ? 0.5 : 0.06, v); g.connect(master); [3520, 5230, 7340, 9130].forEach((f, k) => { const o = ctx.createOscillator(); o.frequency.value = f; const og = ctx.createGain(); og.gain.value = [1, 0.7, 0.45, 0.3][k]; o.connect(og); og.connect(g); o.start(t); o.stop(t + (open ? 0.52 : 0.08)); }); }
  function chord(ms, t, v) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; const g = ctx.createGain(); decay(g, t, 0.012, 0.2, v); ms.forEach(m => { [-9, 9].forEach(c => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mf(m + 12); o.detune.value = c; o.connect(lp); o.start(t); o.stop(t + 0.22); }); }); lp.connect(g); g.connect(master); }
  function bass(m, t, v) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; const g = ctx.createGain(); decay(g, t, 0.01, 0.34, v); const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mf(m); o.connect(lp); lp.connect(g); g.connect(master); o.start(t); o.stop(t + 0.36); }
  function sched(s, t, tr) {
    const bar = Math.floor(s / 8), i = s % 8;
    const coda = !tr.xote && bar >= 48, b8 = coda ? 4 + (bar - 48) : bar % 8, second = !coda && bar % 16 >= 8, ch = tr.ch[b8];
    if (tr.xote) {
      // xote: grave firme no tempo, agudos arrastados, triângulo em colcheias
      if (i === 0) grave(t, 0.9); if (i === 4) grave(t, 0.65); if (i === 2 || i === 6) agudo(t, 0.5); if (i === 7) agudo(t, 0.25);
      if (i === 0 || i === 4) tri(t, 0.07, false); if (i === 2 || i === 6) tri(t, 0.1, true); if (i % 2) tri(t, 0.035, false);
    } else {
      // baião: grave no tempo, agudo na síncope
      if (i === 0) grave(t, 0.95); if (i === 3) agudo(t, 0.5); if (i === 4) grave(t, 0.7); if (i === 6) agudo(t, 0.55); if (i === 7) agudo(t, 0.28);
      if (i === 0 || i === 4) tri(t, 0.07, false); if (i === 2 || i === 6) tri(t, 0.11, true); if (i === 3 || i === 7) tri(t, 0.04, false);
    }
    if (i === 0) bass(tr.root[b8], t, 0.45); if (i === 4) bass(tr.fifth[b8], t, 0.35);
    if (i === 2 || i === 6) chord(ch, t, 0.06);
    tr.mel[second ? 1 : 0][b8].forEach(([st, n, len]) => {
      if (st !== i) return; const d = len * tr.S * (tr.xote ? 1.0 : 0.97);
      reed(n, t, d, 0.15, second ? 3400 : 2800);
      const h = third(n, tr.pc); if (h && len >= 2) reed(h, t, d, 0.07, 2200);
      if (second && len >= 2) fife(n, t, d, 0.035);
    });
  }
  function tick() { while (next < ctx.currentTime + 0.3) { const tr = TR[ti]; sched(ts, next, tr); next += tr.S; ts++; if (ts >= tr.bars * 8) { ts = 0; ti = (ti + 1) % TR.length; next += 0.25; } } }
  function start() {
    if (on) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0;
        noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate); { const d = noise.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; }
        const dl = ctx.createDelay(); dl.delayTime.value = 0.2778; const fb = ctx.createGain(); fb.gain.value = 0.28; const wet = ctx.createGain(); wet.gain.value = 0.35;
        master.connect(ctx.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ctx.destination);
      }
      ctx.resume(); on = true; next = ctx.currentTime + 0.1;
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.22, ctx.currentTime, 0.8);
      clearInterval(timer); timer = setInterval(tick, 50);
    } catch (e) { on = false; }
    ui_();
  }
  function stop() {
    if (!ctx) return; on = false;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
    setTimeout(() => { if (!on) { clearInterval(timer); timer = 0; ctx.suspend(); } }, 700); ui_();
  }
  function ui_() { const b = document.getElementById('musicbtn'); if (b) { b.textContent = on ? '🎶' : '🔇'; b.setAttribute('aria-pressed', on); } }
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { ctx.suspend(); } else if (on) { ctx.resume(); next = ctx.currentTime + 0.1; } });
  return {
    auto() { let m = null; try { m = localStorage.getItem('nv_music'); } catch (e) { } if (m !== '0') start(); else ui_(); },
    toggle() { const will = !on; try { localStorage.setItem('nv_music', will ? '1' : '0'); } catch (e) { } will ? start() : stop(); },
    get on() { return on; }, ui: ui_
  };
})();

/* =====================================================
   ABERTURA DE CINEMA
   ===================================================== */
let introTimers = [], raf = 0;
function runIntro() {
  const el = $('#intro'); if (!el) return;
  introTimers.forEach(clearTimeout); introTimers = [];
  skyTheme(false);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  el.className = ios ? 'ios' : ''; el.style.height = '';
  if (ios) { const H = Math.max(innerHeight, (screen && screen.height) || 0, document.documentElement.clientHeight); el.style.height = (H + 260) + 'px'; }
  el.hidden = false; el.style.display = ''; el.setAttribute('aria-hidden', 'false');
  void el.offsetWidth;
  const at = (ms, fn) => introTimers.push(setTimeout(fn, ms));
  at(80, () => el.classList.add('go'));
  at(1400, () => el.classList.add('t1'));
  at(2200, () => el.classList.add('t2'));
  at(3000, () => el.classList.add('t3'));
  at(3800, () => { el.classList.add('tap'); ready = true; });
  let ready = false;
  el.onclick = () => { if (ready) finish(); };
  function finish() {
    introTimers.forEach(clearTimeout); introTimers = [];
    try { sessionStorage.setItem('nv_intro', '1'); } catch (e) { }
    el.classList.add('out'); skyTheme(true); Music.auto();
    $('#app').hidden = false; render();
    setTimeout(() => { el.style.display = 'none'; el.setAttribute('aria-hidden', 'true'); cancelAnimationFrame(raf); }, 1000);
  }
}
function startFire() {
  const cv = $('#fire'), ctx = cv.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  size();
  const N = 70, ps = [];
  const mk = (init) => ({ x: Math.random() * cv.width, y: init ? Math.random() * cv.height : cv.height + 10, r: (Math.random() * 2 + 0.8) * dpr, vy: -(Math.random() * 0.25 + 0.08) * dpr, ph: Math.random() * 6.28, sp: Math.random() * 0.02 + 0.008, a: Math.random() * 0.5 + 0.3 });
  for (let i = 0; i < N; i++) ps.push(mk(true));
  cancelAnimationFrame(raf);
  const loop = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => {
      p.ph += p.sp; p.y += p.vy; p.x += Math.sin(p.ph) * 0.35 * dpr;
      if (p.y < -10) Object.assign(p, mk(false));
      const al = p.a * (0.55 + 0.45 * Math.sin(p.ph * 3));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      g.addColorStop(0, `rgba(255,232,160,${al})`); g.addColorStop(1, 'rgba(255,200,100,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 6.283); ctx.fill();
    });
    raf = requestAnimationFrame(loop);
  };
  loop();
}

/* ---------- início ---------- */
function boot() {
  try { const m = /#sala=(NVS\.[0-9a-f]{32}\.[A-Za-z0-9_-]{22})/.exec(location.hash); if (m && !Sync.on()) { history.replaceState(null, '', location.pathname + location.search); if (confirm('Entrar na sala de sincronização deste link? Só aceite se foi o Igor ou a Júlia que mandou.')) Sync.join(m[1]).then(() => { render(); toast('Sincronizado com o outro celular ✔'); }).catch(() => { }); } } catch (e) { }
  try { const c = /#cod=([A-Za-z0-9_-]+)/.exec(location.hash); if (c) { history.replaceState(null, '', location.pathname + location.search); if (confirm('Guardar os códigos da viagem neste celular?')) { const bin = atob(c[1].replace(/-/g, '+').replace(/_/g, '/')); S.pess = clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, x => x.charCodeAt(0))))); save(); } } } catch (e) { }
  Sync.start();
  let seen = false; try { seen = sessionStorage.getItem('nv_intro') === '1'; } catch (e) { }
  if (seen) { $('#intro').style.display = 'none'; skyTheme(true); $('#app').hidden = false; render(); }
  else runIntro();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => { });
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !window.__nvr) { window.__nvr = 1; location.reload(); } });
  }
}
Music.ui();
/* sem zoom: bloqueia pinça e toque duplo (iOS ignora user-scalable) */
['gesturestart', 'gesturechange', 'gestureend'].forEach(e => document.addEventListener(e, ev => ev.preventDefault()));
document.addEventListener('touchmove', ev => { if (ev.touches.length > 1) ev.preventDefault(); }, { passive: false });
let lastTap = 0; document.addEventListener('touchend', ev => { const n = Date.now(); if (n - lastTap < 320 && !ev.target.closest('input,textarea,select')) ev.preventDefault(); lastTap = n; }, { passive: false });
document.addEventListener('wheel', ev => { if (ev.ctrlKey) ev.preventDefault(); }, { passive: false });
boot();
})();
