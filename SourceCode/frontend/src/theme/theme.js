import { createTheme } from '@mui/material/styles'

// Tüm renkler tek yerde. Sayfa açılınca CSS değişkeni (--c-...) olarak yazılır.
const TOKENS = {
  // Pastel, airy pinks on soft cream
  ink: '#1A1A1A', muted: '#6F6A68', cream: '#FFFDF7', paper: '#FFFFFF',
  pink: '#F6DCD8', blush: '#FBEDEA', rose: '#E7B5AE', deep: '#C76E68', gray: '#FFF5F3', line: '#F2DCDC',
  butter: '#FFF3B0', peach: '#FFDDD2', lilac: '#E8DDFB', lavender: '#CDB4F0', baby: '#DCEBFB', mint: '#D9F3E6',
  fuchsia: '#E0197A', soldout: '#E9E7E6',
  glass: 'rgba(255,255,255,.85)', nav: 'rgba(251,237,234,.92)', sticker: '#FFFFFF', checker: '#F9C9DE',
  bar: '#FFF3B0', barInk: '#1A1A1A',
}

// Bileşenlerde kullanılan renkler
export const palette = Object.fromEntries(Object.keys(TOKENS).map((k) => [k, `var(--c-${k})`]))

const cssVars = {
  ...Object.fromEntries(Object.entries(TOKENS).map(([k, v]) => [`--c-${k}`, v])),
  '--fuchsia': TOKENS.fuchsia,
}

const heading = { fontFamily: 'var(--font-heading)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }

export const theme = createTheme({
  palette: {
    primary: { main: TOKENS.fuchsia, dark: '#B8125F', light: '#FBD3E6', contrastText: '#fff' },
    secondary: { main: TOKENS.pink, dark: TOKENS.rose, light: TOKENS.blush, contrastText: TOKENS.ink },
    background: { default: TOKENS.cream, paper: TOKENS.paper },
    text: { primary: TOKENS.ink, secondary: TOKENS.muted },
    divider: TOKENS.line,
    error: { main: '#C2413A' },
    success: { main: '#3F7D5B' },
    warning: { main: '#B8742A' },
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
      styleOverrides: { ':root': { ...cssVars, colorScheme: 'light', backgroundColor: TOKENS.cream }, '::selection': { background: palette.pink } },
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
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#F0A9C9' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--fuchsia)', borderWidth: 1.5 },
        },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { '&.Mui-focused': { color: '#B8125F' } } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 500, borderRadius: 999 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', minHeight: 52 } } },
    MuiTabs: { styleOverrides: { indicator: { height: 2 } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: '#1A1A1A', color: '#fff', fontSize: '0.75rem', borderRadius: 6 } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 14 }, filled: { color: '#fff' } } },
    MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
    MuiMenu: { styleOverrides: { paper: { borderRadius: 16, border: `1.5px solid ${palette.line}`, boxShadow: '0 12px 30px rgba(224,25,122,.10)' } } },
  },
})
