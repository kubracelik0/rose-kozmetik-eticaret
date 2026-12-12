// 3. renk (vurgu) seçimi. Karar verilince DEFAULT_ACCENT'i ayarlayıp AccentSwitcher'ı kaldırın.
export const ACCENTS = {
  none: { label: 'None', swatch: '#F6DCD8' },
  coral: { label: 'Coral', swatch: '#E8505B' },
  fuchsia: { label: 'Fuchsia', swatch: '#D6336C' },
  cobalt: { label: 'Cobalt', swatch: '#2F5BEA' },
  sky: { label: 'Sky blue', swatch: '#6FA8DC' },
  lilac: { label: 'Lilac', swatch: '#9B6BD6' },
  cherry: { label: 'Cherry', swatch: '#C21F3A' },
  sage: { label: 'Sage', swatch: '#7A9E7E' },
  hotpink: { label: 'Hot pink', swatch: '#E6007E', group: 'Fuchsia shades' },
  magenta: { label: 'Magenta', swatch: '#C2185B', group: 'Fuchsia shades' },
  raspberry: { label: 'Raspberry', swatch: '#B5175B', group: 'Fuchsia shades' },
  berry: { label: 'Berry', swatch: '#8E1F4F', group: 'Fuchsia shades' },
  orchid: { label: 'Orchid', swatch: '#C13584', group: 'Fuchsia shades' },
  watermelon: { label: 'Watermelon', swatch: '#E84A6F', group: 'Fuchsia shades' },
}
export const DEFAULT_ACCENT = 'cherry'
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
