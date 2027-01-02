/* Simula presenza: l'automazione e la serata di esempio usano le stesse tabelle / presence simulation: the automation and the sample evening share the same tables */
export const ZONE = { cucina: 'c', soggiorno: 'g', tv: 'g', mansarda: 'g', camera: 'n', cameretta: 'n', bagno: 'b', antibagno: 'p', scale: 'p', lavanderia: 'p', ripostiglio: 'p', soffitta: 'p', cantina: 'p' };
/* minuti accesa, dal piu' corto al piu' lungo / minutes on, shortest to longest */
export const DURATE = { g: [35, 95], c: [20, 50], n: [12, 40], b: [5, 14], p: [3, 8], e: [10, 30] };
/* quanto e' probabile ogni stanza nelle varie fasce / how likely each kind of room is */
export const PESI = { sera: { g: 5, c: 3, n: 1, b: 1, p: 1, e: 1 }, cena: { g: 4, c: 5, n: 1, b: 1, p: 1, e: 1 }, tardi: { g: 2, c: 1, n: 5, b: 2, p: 1, e: 0 }, mattina: { g: 1, c: 4, n: 3, b: 3, p: 1, e: 0 }, notte: { g: 0, c: 0, n: 0, b: 1, p: 0, e: 0 }, no: { g: 0, c: 0, n: 0, b: 0, p: 0, e: 0 } };
const ore = t => { const [h, m] = String(t).split(':').map(Number); return +(h + m / 60).toFixed(4); };
const PIANO = `{%- set o = now() -%}{%- set g = o.toordinal() -%}{%- set h = o.hour + o.minute / 60 -%}{%- set hs = h if h >= 12 else h + 24 -%}
{%- set att = states[home3d_presenza.interruttore].last_changed | as_local if states[home3d_presenza.interruttore] else o -%}{%- set subito = home3d_presenza.inizio == 'subito' and (att - timedelta(hours=5)).date() == (o - timedelta(hours=5)).date() -%}
{%- set buio = subito or state_attr('sun.sun', 'elevation') | float(0) < 2 -%}
{%- set letto = home3d_presenza.letto_h + (g * 7919 % 41 - 20) / 60 -%}{%- set sveglia = home3d_presenza.sveglia_h + (g * 6271 % 31 - 15) / 60 -%}
{%- set fase = 'no' if not buio else ('tardi' if letto - hs < 1.2 else 'cena' if 18 <= h < 21 else 'sera') if hs < letto else 'mattina' if (home3d_presenza.mattina and sveglia <= h < 12) or (subito and 5 <= h < 12) else 'notte' if home3d_presenza.notte and hs > letto + 0.75 and h < sveglia - 0.5 else 'no' -%}
{%- set n = namespace(acc=0, off=[], cand=[], tutte=[]) -%}
{%- for l in home3d_presenza.luci -%}{%- set s = states[l.e] -%}{%- if s -%}{%- set t = as_timestamp(s.last_changed) | int(0) -%}{%- set mi = (as_timestamp(o) - t) / 60 -%}
{%- if s.state == 'on' and s.context.user_id is none -%}{%- set d = durate[l.z] -%}{%- if mi >= d[0] + (t * 7919 + loop.index * 97) % (d[1] - d[0] + 1) or (fase == 'no' and l.z != 'n') or (fase == 'notte' and l.z not in ['n', 'b']) -%}{%- set n.off = n.off + [l.e] -%}{%- else -%}{%- set n.acc = n.acc + 1 -%}{%- endif -%}
{%- elif s.state == 'on' -%}{%- set n.acc = n.acc + 1 -%}
{%- elif s.state == 'off' -%}{%- set p = [l.e] * pesi[fase][l.z] -%}{%- set n.tutte = n.tutte + p -%}{%- if mi >= 12 -%}{%- set n.cand = n.cand + p -%}{%- endif -%}{%- endif -%}{%- endif -%}{%- endfor -%}
{%- set x = (g * 48 + (h * 2) | int) * 7919 % 100 -%}{%- set voluti = [1 if x < 20 else 2 if x < 70 else 3, home3d_presenza.max, 2 if fase == 'mattina' else 3] | min -%}
{%- set c = n.cand if n.cand or n.acc else n.tutte -%}
{%- set si = c and (n.acc == 0 and range(1000) | random < 13 if fase == 'notte' else n.acc < voluti and (n.acc == 0 or range(100) | random < 45)) -%}
{{ {'on': [c | random] if si else [], 'off': n.off} }}`;
const TUE = `{{ home3d_presenza.luci | map(attribute='e') | select('is_state', 'on') | reject('in', states | selectattr('context.user_id') | map(attribute='entity_id') | list) | list }}`;
export function presenza(f, sw, alias, desc) {
  const l = ore(f.letto), dati = { v: 1, inizio: f.inizio === 'subito' ? 'subito' : 'buio', letto: f.letto, sveglia: f.sveglia, letto_h: l < 12 ? l + 24 : l, sveglia_h: ore(f.sveglia), mattina: !!f.mattina, notte: !!f.notte, rientro: !!f.rientro, max: +f.max || 2, interruttore: sw, luci: f.luci.map(({ e, z }) => ({ e, z })) };
  return { alias, description: desc, mode: 'restart', max_exceeded: 'silent', variables: { home3d_presenza: dati },
    triggers: [{ trigger: 'state', entity_id: [sw], from: 'off', to: 'on', id: 'avvio' }, { trigger: 'state', entity_id: [sw], from: 'on', to: 'off', id: 'fine' }, { trigger: 'time_pattern', minutes: '/3', id: 'giro' }, ...(f.rientro ? [{ trigger: 'numeric_state', entity_id: ['zone.home'], above: 0, id: 'rientro' }] : [])],
    conditions: [{ condition: 'or', conditions: [{ condition: 'trigger', id: ['fine'] }, { condition: 'state', entity_id: sw, state: 'on' }] }],
    actions: [{ choose: [
      { conditions: [{ condition: 'trigger', id: ['rientro'] }], sequence: [{ action: 'input_boolean.turn_off', target: { entity_id: sw } }] },
      { conditions: [{ condition: 'trigger', id: ['fine'] }], sequence: [{ variables: { spegni: TUE } }, { if: [{ condition: 'template', value_template: '{{ spegni | count > 0 }}' }], then: [{ action: 'homeassistant.turn_off', target: { entity_id: '{{ spegni }}' } }] }] }],
      default: [{ if: [{ condition: 'trigger', id: ['giro'] }], then: [{ delay: { seconds: '{{ range(0, 100) | random }}' } }] }, { variables: { durate: DURATE, pesi: PESI } }, { variables: { piano: PIANO } },
        { if: [{ condition: 'template', value_template: '{{ piano.on | count > 0 }}' }], then: [{ action: 'homeassistant.turn_on', target: { entity_id: '{{ piano.on }}' } }, { delay: { seconds: '{{ range(3, 16) | random }}' } }] },
        { if: [{ condition: 'template', value_template: '{{ piano.off | count > 0 }}' }], then: [{ action: 'homeassistant.turn_off', target: { entity_id: '{{ piano.off }}' } }] }] }] };
}
/* una serata di esempio, con le stesse regole / a sample evening with the same rules: [{e, da, a}] in ore */
export function serata(f, tramonto, seme) {
  let q = seme * 7919 + 13; const R = n => { q = (q * 48271) % 2147483647; return q % n; }, l0 = ore(f.letto), letto = (l0 < 12 ? l0 + 24 : l0) + (R(41) - 20) / 60, S = f.luci.map(l => ({ ...l, on: 0, da: -9, lim: 0 })), out = [];
  for (let h = Math.max(12, tramonto - .1); h < letto + .8; h += .05) {
    const fase = h >= letto ? 'no' : letto - h < 1.2 ? 'tardi' : h >= 18 && h < 21 ? 'cena' : 'sera', x = (seme * 48 + Math.floor(h * 2)) * 7919 % 100; let acc = 0; const via = [];
    for (const s of S) if (s.on) { if ((h - s.da) * 60 >= s.lim || fase === 'no' && s.z !== 'n') via.push(s); else acc++; }
    const c0 = S.filter(s => !s.on).flatMap(s => Array(PESI[fase][s.z]).fill(s)), c1 = c0.filter(s => (h - s.da) * 60 >= 12), c = c1.length || acc ? c1 : c0;
    if (c.length && acc < Math.min(x < 20 ? 1 : x < 70 ? 2 : 3, +f.max || 2) && (!acc || R(100) < 45)) { const s = c[R(c.length)], d = DURATE[s.z]; s.on = 1; s.da = h; s.lim = d[0] + R(d[1] - d[0] + 1); }
    for (const s of via) { out.push({ e: s.e, da: s.da, a: h }); s.on = 0; s.da = h; }
  }
  for (const s of S) if (s.on) out.push({ e: s.e, da: s.da, a: letto + .8 }); return out;
}
