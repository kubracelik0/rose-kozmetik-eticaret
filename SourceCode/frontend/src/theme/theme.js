import { createTheme } from '@mui/material/styles'

// Pembe, yumuşak ve estetik kozmetik teması
const theme = createTheme({
  palette: {
    primary: { main: '#E91E8C', light: '#F8BBD0', dark: '#B0126A', contrastText: '#FFFFFF' },
    secondary: { main: '#F48FB1', light: '#FCE4EC', dark: '#C2185B', contrastText: '#FFFFFF' },
    background: { default: '#FFF5F8', paper: '#FFFFFF' },
    text: { primary: '#4A2C3A', secondary: '#8C6577' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 999, paddingInline: 22 } },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 20, boxShadow: '0 8px 24px rgba(233, 30, 140, 0.08)' },
      },
    },
    MuiAppBar: {
      styleOverrides: { root: { boxShadow: '0 2px 12px rgba(233, 30, 140, 0.10)' } },
    },
  },
})

export default theme
