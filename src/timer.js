/* Spegnimento programmato: quando si spegne ogni luce accesa / scheduled switch-off: when each lit light goes off
   Lo ricava da: minuti scritti a mano, entita' timer, conto alla rovescia del dispositivo, automazioni / from: minutes typed by hand, timer entities, the device's own countdown, automations
   Lo stesso file e' in Home3D e Home3D-Dashboard / same file in Home3D and Home3D-Dashboard */
const L_ = x => x == null ? [] : [].concat(x), dom = i => String(i).split('.')[0], CHIAVE = 'home3d_timers';
const sec = d => { if (d == null || d === '') return 0; if (typeof d === 'number') return d; if (typeof d === 'object') { const v = ['days', 'hours', 'minutes', 'seconds'].map(k => d[k] == null ? 0 : +d[k]); return v.some(isNaN) ? NaN : v[0] * 86400 + v[1] * 3600 + v[2] * 60 + v[3]; } const m = /^(\d+):(\d\d)(?::(\d\d))?(?:\.\d+)?$/.exec(d); return m ? +m[1] * 3600 + +m[2] * 60 + (+m[3] || 0) : isNaN(+d) ? NaN : +d; };
/* entita' colpite da un'azione, anche per area e dispositivo / entities hit by an action, by area and device too */
const colpite = (h, a) => { const t = { ...(a.data || {}), ...a, ...(a.target || {}) }, E = h.entities || {}, D = h.devices || {}, o = L_(t.entity_id).flatMap(x => String(x).split(',')).map(x => x.trim()), dev = L_(t.device_id), ar = L_(t.area_id), s = String(a.action || a.service || '').split('.')[0]; if (dev.length || ar.length) for (const e of Object.values(E)) if ((s === 'homeassistant' || dom(e.entity_id) === s) && (dev.includes(e.device_id) || ar.includes(e.area_id || D[e.device_id]?.area_id))) o.push(e.entity_id); return o.filter(x => x.includes('.')); };
const stato = (t, v) => { if (v == null) return false; return L_(v).map(x => x === true ? 'on' : x === false ? 'off' : String(x)).includes(t); };
/* un'automazione → le sue regole di spegnimento / one automation → its switch-off rules */
export function regole(h, id, c) {
  if (dom(id) === 'script') c = { triggers: [{ trigger: 'script' }], actions: c.sequence }; // uno script conta da quando parte / a script counts from when it starts
  const R = [], tr = L_(c.triggers ?? c.trigger).flatMap(t => t?.triggers ? L_(t.triggers) : t).filter(t => t && typeof t === 'object' && t.enabled !== false), co = L_(c.conditions ?? c.condition).filter(x => x && x.enabled !== false), bp = c.use_blueprint;
  if (bp) { const i = bp.input || {}; if (/motion_light/.test(bp.path || '') && i.motion_entity && i.light_target) { const s = sec(i.no_motion_wait ?? 120); if (!isNaN(s)) R.push({ a: id, t: 'stato', e: L_(i.motion_entity), to: 'off', s, off: colpite(h, { action: 'light.turn_off', target: i.light_target }), co: [] }); } return R; }
  const pas = (L, base, s) => {
    for (const q of L_(L)) {
      if (!q || typeof q !== 'object' || q.enabled === false) continue; if (q.sequence && !q.repeat) { const r = pas(q.sequence, base, s); if (!r) return null; [base, s] = r; continue; }
      if (q.delay != null) { const d = sec(q.delay); if (isNaN(d)) return null; s += d; continue; }
      if (q.wait_for_trigger) { const w = L_(q.wait_for_trigger)[0], d = sec(w?.for); if (!w || (w.trigger || w.platform) !== 'state' || w.to == null || isNaN(d)) return null; base = { t: 'stato', e: L_(w.entity_id), to: L_(w.to).map(String)[0], run: true }; s = d; continue; }
      if (q.wait_template || q.repeat || q.stop != null) return null; if (q.if || q.choose || q.parallel || q.condition || q.conditions) { if (q.condition && !/turn_off/.test(JSON.stringify(q))) return null; continue; }
      const n = String(q.action || q.service || ''), to = L_(q.target?.entity_id ?? q.entity_id ?? q.data?.entity_id);
      if (/\.turn_off$/.test(n) || q.type === 'turn_off') { const off = colpite(h, q); if (off.length) for (const b of [].concat(base)) if (s > 0 || b.s0 > 0 || b.t === 'timer') R.push({ a: id, ...b, s: s + (b.s0 || 0), off, co }); }
      const sc = /^script\.(turn_on|toggle)$/.test(n) ? to : dom(n) === 'script' && !/\.(turn_off|reload)$/.test(n) ? [n] : []; if (sc.length) for (const t of tr) if ((t.trigger || t.platform) === 'state') { const m = L_(t.entity_id).filter(i => dom(i) === 'binary_sensor'); if (m.length) R.push({ a: id, t: 'chiama', e: m, script: sc, off: [] }); }
      if (n === 'timer.start' && to.length) R.push({ a: id, t: 'avvia', timer: to });
    } return [base, s];
  };
  const B = tr.map(t => { const p = t.trigger || t.platform; if (p === 'state' && t.to != null && !t.attribute) { const d = sec(t.for); return isNaN(d) ? null : { t: 'stato', e: L_(t.entity_id), to: L_(t.to).map(String)[0], s0: d }; } if (p === 'event' && t.event_type === 'timer.finished' && t.event_data?.entity_id) return { t: 'timer', e: L_(t.event_data.entity_id), s0: 0 }; if (p === 'state' && t.from === 'active' && L_(t.entity_id).every(e => dom(e) === 'timer')) return { t: 'timer', e: L_(t.entity_id), s0: 0 }; return { t: 'corsa', s0: 0 }; }).filter(Boolean).map(b => b.t === 'stato' && !b.s0 ? { ...b, t: 'corsa' } : b);
  if (B.length) pas(c.actions ?? c.action, B, 0); for (const r of R) delete r.s0; const v = new Set(); return R.filter(r => r.off && !v.has(JSON.stringify(r)) && v.add(JSON.stringify(r)));
}
/* le regole si leggono una volta per pagina, e di nuovo se le automazioni cambiano / read once per page, again when automations change */
export function leggi(h, dopo) {
  const G = window.__home3dTimer ||= { R: [], k: '', t: 0, f: new Set() }; if (dopo) G.f.add(dopo); const A = Object.keys(h.states).filter(i => ['automation', 'script'].includes(dom(i))), k = A.join(), ora = Date.now(); if (G.in || G.k === k && ora - G.t < 300000) return G; G.in = true; G.k = k; G.t = ora;
  (async () => {
    let R = [], m = {}; try {
      if (h.user?.is_admin) { for (let i = 0; i < A.length; i += 8) await Promise.all(A.slice(i, i + 8).map(async id => { try { const r = await h.callWS({ type: dom(id) + '/config', entity_id: id }); R.push(...regole(h, id, r?.config || r || {})); } catch (e) { /* non leggibile */ } })); R.sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : 1);
        /* chi non e' amministratore non puo' leggere le automazioni: trova qui le regole gia' pronte / non-admins cannot read automations: they find the rules here */
        try { const v = (await h.callWS({ type: 'frontend/get_system_data', key: CHIAVE }))?.value; m = v?.m || {}; if (JSON.stringify(v?.r || []) !== JSON.stringify(R)) await h.callWS({ type: 'frontend/set_system_data', key: CHIAVE, value: { ...v, r: R } }); } catch (e) { /* versione senza dati di sistema */ }
      } else { const v = (await h.callWS({ type: 'frontend/get_system_data', key: CHIAVE }))?.value; R = v?.r || []; m = v?.m || {}; }
    } catch (e) { /* nessuna regola */ }
    G.R = R; G.m = m; G.in = false; for (const f of G.f) f();
  })(); return G;
}
/* minuti e timer scelti a mano nella Dashboard: valgono anche nella casa 3D / minutes and timers picked in the Dashboard apply to the 3D house too */
export async function scrivi(h, luci) { const m = {}; for (const l of luci) if (l.off_after || l.timer) m[l.entity] = { ...(l.off_after ? { off_after: l.off_after } : {}), ...(l.timer ? { timer: l.timer } : {}), ...(l.off_after && l.motion ? { motion: l.motion } : {}) }; const G = window.__home3dTimer; if (G) { G.m = m; for (const f of G.f) f(); } try { const v = (await h.callWS({ type: 'frontend/get_system_data', key: CHIAVE }))?.value; if (JSON.stringify(v?.m || {}) !== JSON.stringify(m)) await h.callWS({ type: 'frontend/set_system_data', key: CHIAVE, value: { ...v, m } }); } catch (e) { /* versione senza dati di sistema */ } }
/* scrive il tempo rimasto in ogni elemento data-fine; dice se qualcuno e' scaduto / writes the time left; tells whether one ran out */
export const batti = R => { let z = false; for (const e of R.querySelectorAll('[data-fine]')) { const r = +e.dataset.fine - Date.now(), t = mmss(r); if (r <= 0) z = true; if (e.textContent !== t) e.textContent = t; const b = e.closest('.tp')?.querySelector('i'); if (b) b.style.width = Math.max(0, Math.min(100, r / +e.dataset.tot * 100)).toFixed(1) + '%'; } return z; };
export const via = f => window.__home3dTimer?.f.delete(f);
const GS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], ms = e => e ? Date.parse(e) : NaN;
/* la condizione varra' al momento dello spegnimento? null = non si sa / will the condition hold at switch-off time? null = unknown */
const vale = (h, c, fine, id) => { if (typeof c !== 'object') return null; if (c.condition === 'state') return !c.for && !c.attribute && L_(c.entity_id).every(e => stato(h.states[e]?.state, c.state)); if (c.condition === 'time') { const d = new Date(fine), m = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), a = c.after == null ? 0 : sec(c.after), b = c.before == null ? 86400 : sec(c.before); if (isNaN(a) || isNaN(b) || c.weekday && !L_(c.weekday).includes(GS[d.getDay()])) return false; return a <= b ? m >= a && m < b : m >= a || m < b; } if (c.condition === 'sun' || c.condition === 'template') return null; if (c.condition === 'and') return L_(c.conditions).every(x => vale(h, x, fine, id)); if (c.condition === 'or') return L_(c.conditions).some(x => vale(h, x, fine, id)); return null; };
const parole = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(w => w && !/^(timer|luce|luci|light|lights|lampada|lamp|spegni|spegnimento|off|di|del|della|dello|in|la|il|presa|switch)$/.test(w)).sort().join(' ');
/* quando si spegne: {fine, tot} in millisecondi, oppure null / when it goes off, or null */
export function spegne(h, l, G = window.__home3dTimer) {
  const id = l?.entity || l, S = h.states; l = { ...(G?.m?.[id] || {}), ...(typeof l === 'object' ? l : {}) }; const e = S[id]; if (!e || e.state !== 'on') return null; const ora = Date.now(), T = [], F = [], da = ms(e.last_changed), su = (fine, tot) => { if (fine > ora && fine - ora < 864e5) T.push({ fine, tot: Math.max(tot || 0, fine - ora) }); };
  /* minuti a mano: con `motion` ripartono a ogni movimento / typed minutes: with `motion` every movement restarts them */
  if (+l.off_after > 0) { const d = l.off_after * 6e4, V = L_(l.motion).map(i => S[i]).filter(Boolean); if (V.some(x => x.state === 'on')) F.push(d); else su(Math.max(da, ...V.filter(x => x.state === 'off').map(x => ms(x.last_changed))) + d, d); }
  const tim = i => { const t = S[i]; if (t?.state === 'active') su(ms(t.attributes.finishes_at), sec(t.attributes.duration) * 1000); }; if (l.timer) { if (dom(l.timer) === 'timer') tim(l.timer); else conta(h, l.timer, su); return T[0] || null; }
  const me = new Set([id]); for (const g of Object.values(S)) if (['light', 'switch', 'group'].includes(dom(g.entity_id)) && Array.isArray(g.attributes.entity_id) && g.attributes.entity_id.includes(id)) me.add(g.entity_id);
  for (const r of G?.R || []) { if (!r.off.some(x => me.has(x)) || S[r.a]?.state !== 'on') continue; const a = S[r.a], d = r.s * 1000; let fine = NaN;
    if (r.t === 'timer') { for (const i of r.e) if (S[i]?.state === 'active') fine = ms(S[i].attributes.finishes_at) + d; } else if (r.t === 'stato') { if (r.run && !(a.attributes.current > 0)) continue; const q = r.e.map(i => S[i]).filter(x => x?.state === r.to); if (!q.length || r.to === 'off' && r.e.some(i => dom(i) === 'binary_sensor' && S[i]?.state === 'on')) { if (r.to === 'off' && r.e.some(i => S[i]?.state === 'on')) F.push(d); continue; } fine = Math.min(...q.map(x => ms(x.last_changed) + d).filter(x => x > ora)); } else if (a.attributes.current > 0) fine = ms(a.attributes.last_triggered) + d;
    if (isFinite(fine) && (r.t === 'corsa' || r.run || (r.co || []).every(c => vale(h, c, fine, id)))) su(fine, d); }
  const dev = h.entities?.[id]?.device_id, n = parole(e.attributes.friendly_name || id.split('.')[1]), o = parole(id.split('.')[1]); for (const i in S) { const k = dom(i); if (k === 'timer') { if (S[i].state === 'active') { const a = parole(i.split('.')[1]), b = parole(S[i].attributes.friendly_name || ''); if (a && (a === o || a === n) || b && (b === n || b === o)) tim(i); } } else if (dev && (k === 'sensor' || k === 'number') && h.entities[i]?.device_id === dev && /count_?down|auto_?off_?time|time_?(left|remaining)|tempo_?r(imanente|esiduo)|timer/.test(i)) conta(h, i, su); }
  /* finche' c'e' movimento il conto non parte: `attesa` / while there is movement the countdown has not started: `attesa` */
  return T.sort((a, b) => a.fine - b.fine)[0] || (F.length ? { attesa: true, fine: Infinity, tot: Math.min(...F) } : null);
}
/* sensori che fanno ripartire il timer di una luce / sensors that restart a light's timer */
export const sensori = (id, G = window.__home3dTimer) => [...new Set([...L_(G?.m?.[id]?.motion), ...(G?.R || []).filter(r => r.t === 'stato' && r.to === 'off' && r.off.includes(id) || r.t === 'chiama' && G.R.some(q => r.script.includes(q.a) && q.off.includes(id))).flatMap(r => r.e)])].filter(i => dom(i) === 'binary_sensor');
/* conto alla rovescia del dispositivo: un orario oppure una durata / device countdown: a time or a duration */
const conta = (h, i, su) => { const s = h.states[i], a = s?.attributes || {}; if (!s) return; if (a.device_class === 'timestamp') return su(ms(s.state)); const u = { s: 1, sec: 1, min: 60, h: 3600 }[a.unit_of_measurement], v = a.unit_of_measurement ? u && parseFloat(s.state) * u : sec(s.state); if (v > 0) su(ms(s.last_updated || s.last_changed) + v * 1000); };
export const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), q = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${q}` : `${m}:${q}`; };
