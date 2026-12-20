import { createTheme } from '@mui/material/styles'

// Tüm renkler tek yerde: açık ve koyu tema aynı isimleri kullanır.
// Sayfa açılınca seçili temanın renkleri CSS değişkeni (--c-...) olarak yazılır.
export const TOKENS = {
  // Pastel, airy pinks on butter cream
  light: {
    ink: '#1A1A1A', muted: '#6F6A68', cream: '#FFFBEA', paper: '#FFFFFF',
    pink: '#F6DCD8', blush: '#FBEDEA', rose: '#E7B5AE', deep: '#C76E68', gray: '#FFF5F3', line: '#F2DCDC',
    butter: '#FFF3B0', peach: '#FFDDD2', lilac: '#E8DDFB', baby: '#DCEBFB', mint: '#D9F3E6',
    fuchsia: '#E0197A', soldout: '#E9E7E6',
    glass: 'rgba(255,255,255,.85)', nav: 'rgba(251,237,234,.92)', sticker: '#FFFFFF', checker: '#F9C9DE',
    bar: '#FFF3B0', barInk: '#1A1A1A',
  },
  // Deep plum with muted versions of the same pastels; fuchsia is a little lighter so text stays readable
  dark: {
    ink: '#FBEAF3', muted: '#CDB6CB', cream: '#1E1420', paper: '#2A1B2E',
    pink: '#4A2740', blush: '#2E1C32', rose: '#8E4A70', deep: '#FF9DB5', gray: '#32203A', line: '#4A3350',
    butter: '#4A3D1F', peach: '#50302F', lilac: '#3B2C57', baby: '#233A52', mint: '#21423A',
    fuchsia: '#FF5CA8', soldout: '#45364A',
    glass: 'rgba(42,27,46,.85)', nav: 'rgba(42,27,46,.92)', sticker: '#150C17', checker: '#6B2350',
    bar: '#4A1F3F', barInk: '#FFE1F0',
  },
}

// Bileşenlerde kullanılan renkler: değerler temaya göre kendiliğinden değişir
export const palette = Object.fromEntries(Object.keys(TOKENS.light).map((k) => [k, `var(--c-${k})`]))

const cssVars = (t) => ({
  ...Object.fromEntries(Object.entries(t).map(([k, v]) => [`--c-${k}`, v])),
  '--fuchsia': t.fuchsia,
})

// Başlık fontunun ayarları index.css'teki --font-heading ve --heading-... değişkenlerinden gelir
const heading = { fontFamily: 'var(--font-heading)', fontStyle: 'var(--heading-style)', fontWeight: 'var(--heading-weight)', letterSpacing: 'var(--heading-spacing)', lineHeight: 'var(--heading-line)' }

export function buildTheme(mode) {
  const t = TOKENS[mode]
  const dark = mode === 'dark'
  return createTheme({
    palette: {
      mode,
      primary: { main: t.fuchsia, dark: dark ? '#FF8CC2' : '#B8125F', light: dark ? '#5A2344' : '#FBD3E6', contrastText: dark ? t.cream : '#fff' },
      secondary: { main: t.pink, dark: t.rose, light: t.blush, contrastText: t.ink },
      background: { default: t.cream, paper: t.paper },
      text: { primary: t.ink, secondary: t.muted },
      divider: t.line,
      error: dark ? { main: '#FF8A80', dark: '#B3352E' } : { main: '#C2413A' },
      success: dark ? { main: '#7CCFA0', dark: '#2E6B4A' } : { main: '#3F7D5B' },
      warning: dark ? { main: '#F0B168', dark: '#8F5A1E' } : { main: '#B8742A' },
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
      h1: heading,
      h2: heading,
      h3: heading,
      h4: { fontWeight: 700, letterSpacing: '-0.02em' },
      h5: { fontWeight: 600, letterSpacing: '-0.015em' },
      h6: { fontWeight: 600, letterSpacing: '-0.01em' },
      overline: { fontWeight: 600, letterSpacing: '0.12em', fontSize: '0.7rem', lineHeight: 1.8 },
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.55 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: { ':root': { ...cssVars(t), colorScheme: mode }, '::selection': { background: palette.pink } },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 24, paddingBlock: 10, transition: 'background .2s, color .2s, transform .2s' },
          sizeLarge: { paddingBlock: 14, paddingInline: 32, fontSize: '0.95rem' },
          sizeSmall: { paddingBlock: 6, paddingInline: 14 },
          outlined: { borderColor: palette.ink, color: palette.ink, borderWidth: 1.5, '&:hover': { backgroundColor: '#E0197A', color: '#fff', borderColor: '#E0197A' } },
          contained: {
            '&.MuiButton-colorPrimary:not(.Mui-disabled)': { backgroundColor: 'var(--fuchsia-fill)', color: '#fff', '&:hover': { backgroundColor: '#B8125F' } },
          },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: { root: { borderRadius: 20, border: `1.5px solid ${palette.line}` } },
      },
      MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            backgroundColor: palette.paper,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: palette.line },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: dark ? palette.rose : '#F0A9C9' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--fuchsia)', borderWidth: 1.5 },
          },
        },
      },
      MuiInputLabel: { styleOverrides: { root: { '&.Mui-focused': { color: dark ? 'var(--fuchsia)' : '#B8125F' } } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 500, borderRadius: 999 } } },
      MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', minHeight: 52 } } },
      MuiTabs: { styleOverrides: { indicator: { height: 2 } } },
      MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: dark ? '#5A2F4F' : '#1A1A1A', color: '#fff', fontSize: '0.75rem', borderRadius: 6 } } },
      MuiAlert: { styleOverrides: { root: { borderRadius: 14 }, filled: { color: '#fff' } } },
      MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
      MuiMenu: { styleOverrides: { paper: { borderRadius: 16, border: `1.5px solid ${palette.line}`, boxShadow: '0 12px 30px rgba(224,25,122,.10)' } } },
    },
  })
}
