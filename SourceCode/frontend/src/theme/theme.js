import { createTheme } from '@mui/material/styles'

// Minimal, airy palette: pale millennial pink blocks, white & soft gray surfaces, near-black text
export const palette = {
  ink: '#1A1A1A',
  pink: '#F6DCD8',
  blush: '#FBEDEA',
  rose: '#E7B5AE',
  deep: '#C76E68',
  gray: '#F6F5F4',
  line: '#E8E4E2',
  muted: '#6F6A68',
  fuchsia: '#E0197A',
  fuchsiaDark: '#B8125F',
  butter: '#FFF3B0',
  lilac: '#E8DDFB',
  baby: '#DCEBFB',
  mint: '#D9F3E6',
}

const theme = createTheme({
  palette: {
    primary: { main: palette.ink, contrastText: '#fff' },
    secondary: { main: palette.pink, dark: palette.rose, light: palette.blush, contrastText: palette.ink },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    text: { primary: palette.ink, secondary: palette.muted },
    divider: palette.line,
    error: { main: '#C2413A' },
    success: { main: '#3F7D5B' },
    warning: { main: '#B8742A' },
  },
  shape: { borderRadius: 10 },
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
        containedPrimary: { '&:hover': { backgroundColor: 'var(--cta-hover)' } },
        containedSecondary: { '&:hover': { backgroundColor: palette.rose } },
        outlined: { borderColor: palette.ink, color: palette.ink, '&:hover': { backgroundColor: palette.ink, color: '#fff', borderColor: palette.ink } },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 14, border: `1px solid ${palette.line}` } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: '#fff',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: palette.line },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#BDB6B3' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: palette.ink, borderWidth: 1 },
        },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { '&.Mui-focused': { color: palette.ink } } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 500, borderRadius: 999 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', minHeight: 52 } } },
    MuiTabs: { styleOverrides: { indicator: { height: 2 } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: palette.ink, fontSize: '0.75rem', borderRadius: 6 } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 10 } } },
    MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
    MuiMenu: { styleOverrides: { paper: { border: `1px solid ${palette.line}`, boxShadow: '0 12px 30px rgba(0,0,0,.08)' } } },
  },
})

export default theme
