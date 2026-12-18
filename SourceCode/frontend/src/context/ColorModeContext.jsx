import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ThemeProvider, CssBaseline, useMediaQuery } from '@mui/material'
import { buildTheme, TOKENS } from '../theme/theme'

const ColorModeContext = createContext(null)
const KEY = 'rose-theme' // index.html içindeki küçük betik de bu anahtarı okur

function storedMode() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

// Açık / koyu tema. Kullanıcı seçim yapmadıysa cihazın tercihi (prefers-color-scheme) geçerlidir.
export function ColorModeProvider({ children }) {
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true })
  const [choice, setChoice] = useState(storedMode)
  const mode = choice || (systemDark ? 'dark' : 'light')
  const theme = useMemo(() => buildTheme(mode), [mode])

  useEffect(() => {
    document.documentElement.style.backgroundColor = TOKENS[mode].cream
  }, [mode])

  const toggle = useCallback(() => {
    const next = mode === 'dark' ? 'light' : 'dark'
    setChoice(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Depolama kapalıysa seçim sadece bu oturumda geçerli olur
    }
  }, [mode])

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle])
  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export const useColorMode = () => useContext(ColorModeContext)
