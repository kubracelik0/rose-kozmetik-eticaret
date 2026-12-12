import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import api from '../api/axios'
import { loadAuth, saveAuth } from './authStorage'

const AuthContext = createContext(null)

// Geçici (geliştirme) girişi: e-postadan sabit bir kullanıcı kimliği üretilir.
// admin@rosebeauty.com ile girilirse arka uçtaki örnek admin hesabı (dev-admin) kullanılır.
// TODO (Firebase): signInWithEmailAndPassword / createUserWithEmailAndPassword ile değiştirilecek.
const ADMIN_EMAIL = 'admin@rosebeauty.com'
const devUid = (email) => (email.toLowerCase() === ADMIN_EMAIL ? 'dev-admin' : `dev-${email.toLowerCase()}`)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadAuth)

  const signIn = useCallback(async ({ email, displayName }) => {
    const draft = { uid: devUid(email.trim()), email: email.trim(), displayName: displayName?.trim() || null }
    saveAuth(draft)
    try {
      // Arka uç kullanıcıyı tanır / ilk kez geliyorsa kaydeder ve rolünü döndürür
      const { data } = await api.get('/users/me')
      const full = { ...draft, displayName: data.displayName || draft.displayName, role: data.role }
      saveAuth(full)
      setUser(full)
      return full
    } catch (err) {
      saveAuth(null)
      throw err
    }
  }, [])

  const signOut = useCallback(() => {
    saveAuth(null)
    setUser(null)
  }, [])

  // Sayfa yenilenince rolü sunucudan tazele
  useEffect(() => {
    if (!loadAuth()) return
    api.get('/users/me')
      .then(({ data }) => {
        const stored = loadAuth()
        if (!stored) return
        const full = { ...stored, role: data.role }
        saveAuth(full)
        setUser(full)
      })
      .catch(() => {})
  }, [])

  const value = useMemo(
    () => ({ user, isAdmin: user?.role === 'ADMIN', signIn, signOut }),
    [user, signIn, signOut],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
