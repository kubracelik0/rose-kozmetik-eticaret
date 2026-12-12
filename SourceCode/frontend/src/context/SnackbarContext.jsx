import { createContext, useCallback, useContext, useState } from 'react'
import { Snackbar, Alert } from '@mui/material'

const SnackbarContext = createContext(() => {})

export function SnackbarProvider({ children }) {
  const [state, setState] = useState({ open: false, message: '', severity: 'success', key: 0 })

  const notify = useCallback((message, severity = 'success') => {
    setState({ open: true, message, severity, key: Date.now() })
  }, [])

  const handleClose = (_, reason) => {
    if (reason === 'clickaway') return
    setState((s) => ({ ...s, open: false }))
  }

  return (
    <SnackbarContext.Provider value={notify}>
      {children}
      <Snackbar
        key={state.key}
        open={state.open}
        autoHideDuration={3500}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity={state.severity} variant="filled" sx={{ width: '100%' }}>
          {state.message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  )
}

export const useNotify = () => useContext(SnackbarContext)
