/* Una card che si blocca non deve sparire: Home Assistant la sostituirebbe con «Errore di configurazione» fino al riavvio. Riprova da sola e scrive il motivo.
   A card that fails must not vanish: Home Assistant would replace it with “Configuration error” until a reload. It retries by itself and shows why. */
export function salda(K, nome) {
  return class extends K {
    set hass(h) { try { super.hass = h; this._bene(); } catch (e) { this._male(e); if (!this._riprovo) { this._riprovo = setTimeout(() => { this._riprovo = null; if (!this._hass) this._hass = h; const u = this._hass; try { if (this._conf0) super.setConfig(this._conf0); super.hass = u; this._bene(); } catch (z) { this._male(z); } }, 1500); } } }
    get hass() { return this._hass; }
    setConfig(c) { super.setConfig(c); this._conf0 = c; }
    _bene() { if (this._avv) { this._avv.remove(); this._avv = null; } }
    _male(e) { console.error(nome, e); const R = this.shadowRoot; if (!R) return; const d = this._avv ||= document.createElement('div'); d.style.cssText = 'position:relative;z-index:9;padding:12px 16px;margin:8px;border-radius:14px;background:#7a1f22;color:#fff;font:13px/1.4 sans-serif;overflow-wrap:anywhere'; d.textContent = `${nome}: ${e?.message || e} ${String(e?.stack || '').split('\n')[1]?.trim().replace(/^at /, '· ').replace(/https?:\/\/[^/]+/, '') || ''}`; if (d.parentNode !== R) R.prepend(d); }
  };
}
/* Se il file di una card di questa famiglia non e' arrivato (rete appena riattivata), lo richiede: HA la mostra appena si registra.
   If the file of a sibling card did not arrive (network just waking up), ask for it again: HA shows it as soon as it registers. */
export function soccorso() {
  if (window.__home3dSoccorso) return; window.__home3dSoccorso = true; const RE = /\/(home3d-dashboard|home3d-card|stove-plus-card|awning-plus-card|shutter-plus-card|printer3d-plus-card|laundry-plus-card)\.js/; let n = 0;
  const giro = async () => { n++; let manca = false; try { const h = document.querySelector('home-assistant')?.hass; if (!h) manca = true; else for (const r of await h.callWS({ type: 'lovelace/resources' })) { const t = RE.exec(r.url)?.[1]; if (!t || r.type !== 'module' || customElements.get(t)) continue; manca = true; import(new URL(r.url + (r.url.includes('?') ? '&' : '?') + 'r=' + n, location.origin).href).catch(() => {}); } } catch (e) { manca = true; } if (manca && n < 6) setTimeout(giro, 3000 * n); };
  setTimeout(giro, 3000);
}
