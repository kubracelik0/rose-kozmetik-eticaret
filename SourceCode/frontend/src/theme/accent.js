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
export const DEFAULT_ACCENT = 'none'
const KEY = 'rose-accent'

export function applyAccent(name) {
  const accent = ACCENTS[name] ? name : DEFAULT_ACCENT
  document.documentElement.dataset.accent = accent
  try { localStorage.setItem(KEY, accent) } catch { /* ignore */ }
  return accent
}

// Şimdilik vurgu rengi yok (None). Denemek için adrese ?accent=cherry gibi ekleyin; kayıtlı eski seçim yok sayılır.
export function initAccent() {
  try { localStorage.removeItem(KEY) } catch { /* ignore */ }
  const fromUrl = new URLSearchParams(window.location.search).get('accent')
  document.documentElement.dataset.accent = ACCENTS[fromUrl] ? fromUrl : DEFAULT_ACCENT
  return document.documentElement.dataset.accent
}
