/* Collegamento con Stove+, Tenda+, Tapparella+, Stampa3D+ e Bucato+: usa la card vera, con le impostazioni che ha gia' nelle plance / uses the real card with the settings it already has in your dashboards */
export const SCHEDE = { stufa: ['stove-plus-card', 'Stove+', 'stove-plus-card'], tende: ['awning-plus-card', 'Tenda+', 'awning-plus-card'], tapparelle: ['shutter-plus-card', 'Tapparella+', 'shutter-plus-card'], stampanti: ['printer3d-plus-card', 'Stampa3D+', 'bambulab-printer3d-card'], elettro: ['laundry-plus-card', 'Bucato+', 'laundry-plus-card'] };
export const installata = k => !!customElements.get(SCHEDE[k][0]);
export const link = k => 'https://github.com/alfazulu77/' + SCHEDE[k][2];
let memo = null, quando = 0;
/* tutte le plance leggibili, questa per prima; in memoria per un minuto / every readable dashboard, this one first */
export function plance(hass) {
  if (memo && Date.now() - quando < 60000) return memo; quando = Date.now();
  return memo = (async () => { const qui = location.pathname.split('/')[1]; let U = [!qui || qui === 'lovelace' ? null : qui]; try { U = U.concat((await hass.callWS({ type: 'lovelace/dashboards/list' })).map(d => d.url_path)); } catch (e) { /* elenco non disponibile */ } if (!U.includes(null)) U.push(null);
    return (await Promise.all([...new Set(U)].map(async u => { try { return { u, c: await hass.callWS({ type: 'lovelace/config', url_path: u }) }; } catch (e) { return null; } }))).filter(p => p?.c); })();
}
/* le card di un tipo gia' presenti nelle plance, una per entita' / cards of one kind found in the dashboards, one per entity */
export async function trovate(hass, k) {
  const t = 'custom:' + SCHEDE[k][0], out = [], giu = o => { if (!o || typeof o !== 'object') return; if (o.type === t && (o.entity || k === 'elettro')) { const c = pulita(o); if (k === 'elettro') c.entity ||= c.state_entity || ''; if (!out.some(q => q.entity === c.entity)) out.push(c); return; } for (const q of Object.values(o)) giu(q); };
  for (const p of await plance(hass)) giu(p.c.views); return out;
}
export const pulita = o => { const { type, grid_options, view_layout, visibility, layout_options, card_mod, ...r } = JSON.parse(JSON.stringify(o)); return r; };
export function crea(k, conf, hass) { const e = document.createElement(SCHEDE[k][0]); e.setConfig({ type: 'custom:' + SCHEDE[k][0], ...conf }); e.hass = hass; e.style.display = 'block'; return e; }
