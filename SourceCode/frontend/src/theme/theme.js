import { createTheme } from '@mui/material/styles'

// Minimal, airy palette: pale millennial pink blocks, white & soft gray surfaces, near-black text
export const palette = {
  ink: '#1A1A1A',
  pink: '#F6DCD8',
  blush: '#FBEDEA',
  rose: '#E7B5AE',
  deep: '#C76E68',
  gray: '#FFF5F3',
  line: '#F2DCDC',
  muted: '#6F6A68',
  fuchsia: '#E0197A',
  fuchsiaDark: '#B8125F',
  butter: '#FFF3B0',
  peach: '#FFDDD2',
  lilac: '#E8DDFB',
  baby: '#DCEBFB',
  mint: '#D9F3E6',
}

// Sayfa arka planı: 'butter' = her yerde açık tereyağı sarısı | 'pastel' = ana sayfada sarı→lila→mavi→mint geçişi, diğer sayfalar açık pembe
export const PAGE_BG_VARIANT = 'butter'
const PAGE_BGS = {
  butter: { page: '#FFFBEA', home: '#FFFBEA' },
  pastel: { page: '#FFF8F6', home: 'linear-gradient(180deg, #FFFBEA 0%, #F8F3FE 28%, #F1F7FE 52%, #F0FBF5 76%, #FFF8F6 100%)' },
}
export const pageBg = PAGE_BGS[PAGE_BG_VARIANT]

const theme = createTheme({
  palette: {
    primary: { main: '#E0197A', dark: '#B8125F', light: '#FBD3E6', contrastText: '#fff' },
    secondary: { main: palette.pink, dark: palette.rose, light: palette.blush, contrastText: palette.ink },
    background: { default: pageBg.page, paper: '#FFFFFF' },
    text: { primary: palette.ink, secondary: palette.muted },
    divider: palette.line,
    error: { main: '#C2413A' },
    success: { main: '#3F7D5B' },
    warning: { main: '#B8742A' },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: 'var(--font-display)', fontWeight: 400, letterSpacing: '-0.005em', lineHeight: 1.05 },
    h2: { fontFamily: 'var(--font-display)', fontWeight: 400, letterSpacing: '-0.005em', lineHeight: 1.08 },
    h3: { fontFamily: 'var(--font-display)', fontWeight: 400, letterSpacing: 0, lineHeight: 1.12 },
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
      styleOverrides: { '::selection': { background: palette.pink } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 24, paddingBlock: 10, transition: 'background .2s, color .2s, transform .2s' },
        sizeLarge: { paddingBlock: 14, paddingInline: 32, fontSize: '0.95rem' },
        sizeSmall: { paddingBlock: 6, paddingInline: 14 },
        containedSecondary: { '&:hover': { backgroundColor: palette.rose } },
        outlined: { borderColor: palette.ink, color: palette.ink, borderWidth: 1.5, '&:hover': { backgroundColor: '#E0197A', color: '#fff', borderColor: '#E0197A' } },
        containedPrimary: { boxShadow: '0 3px 0 #B8125F', '&:hover': { backgroundColor: '#C8156C', boxShadow: '0 3px 0 #9E0F52' } },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 20, border: `1.5px solid ${palette.line}` } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: '#fff',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: palette.line },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#F0A9C9' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#E0197A', borderWidth: 1.5 },
        },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { '&.Mui-focused': { color: '#B8125F' } } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 500, borderRadius: 999 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', minHeight: 52 } } },
    MuiTabs: { styleOverrides: { indicator: { height: 2 } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: palette.ink, fontSize: '0.75rem', borderRadius: 6 } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 14 } } },
    MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
    MuiMenu: { styleOverrides: { paper: { borderRadius: 16, border: `1.5px solid ${palette.line}`, boxShadow: '0 12px 30px rgba(224,25,122,.10)' } } },
  },
})

export default theme
