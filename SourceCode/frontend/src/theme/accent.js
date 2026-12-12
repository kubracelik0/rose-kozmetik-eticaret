// 3. renk (vurgu) seçimi. Karar verilince DEFAULT_ACCENT'i ayarlayıp AccentSwitcher'ı kaldırın.
export const ACCENTS = {
  none: { label: 'None', swatch: '#F6DCD8' },
  coral: { label: 'Coral', swatch: '#E8505B' },
  fuchsia: { label: 'Fuchsia', swatch: '#D6336C' },
}
export const DEFAULT_ACCENT = 'none'
const KEY = 'rose-accent'

export function applyAccent(name) {
  const accent = ACCENTS[name] ? name : DEFAULT_ACCENT
  document.documentElement.dataset.accent = accent
  try { localStorage.setItem(KEY, accent) } catch { /* ignore */ }
  return accent
}

// ?accent=coral adresi > kayıtlı seçim > varsayılan
export function initAccent() {
  const fromUrl = new URLSearchParams(window.location.search).get('accent')
  let saved = null
  try { saved = localStorage.getItem(KEY) } catch { /* ignore */ }
  return applyAccent(fromUrl || saved || DEFAULT_ACCENT)
}
