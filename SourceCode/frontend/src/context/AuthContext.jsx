import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { auth } from '../firebase'
import api from '../api/axios'

const AuthContext = createContext(null)

// Arka uçtan kullanıcının rolünü (USER / ADMIN) alır; ilk girişte arka uç kaydı oluşturur
async function loadProfile(fbUser) {
  const { data } = await api.get('/users/me')
  return {
    id: data.id,
    uid: fbUser.uid,
    email: fbUser.email,
    displayName: fbUser.displayName || data.displayName,
    role: data.role,
    skinType: data.skinType,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    return onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null)
        setInitializing(false)
        return
      }
      try {
        setUser(await loadProfile(fbUser))
      } catch {
        // Arka uca ulaşılamazsa en azından giriş bilgisini göster
        setUser({ uid: fbUser.uid, email: fbUser.email, displayName: fbUser.displayName, role: 'USER' })
      } finally {
        setInitializing(false)
      }
    })
  }, [])

  const signIn = useCallback(async ({ email, password }) => {
    const { user: fbUser } = await signInWithEmailAndPassword(auth, email.trim(), password)
    const profile = await loadProfile(fbUser)
    setUser(profile)
    return profile
  }, [])

  const register = useCallback(async ({ name, email, password }) => {
    const { user: fbUser } = await createUserWithEmailAndPassword(auth, email.trim(), password)
    await updateProfile(fbUser, { displayName: name.trim() })
    await fbUser.getIdToken(true) // adın token'a yansıması için yenile
    const profile = await loadProfile(fbUser)
    setUser(profile)
    return profile
  }, [])

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth)
    setUser(null)
  }, [])

  const resetPassword = useCallback((email) => sendPasswordResetEmail(auth, email.trim()), [])

  // Cilt testi sonucu kaydedilince oturumdaki kullanıcıya da yaz
  const setSkinType = useCallback((skinType) => setUser((u) => (u ? { ...u, skinType } : u)), [])

  const value = useMemo(
    () => ({ user, initializing, isAdmin: user?.role === 'ADMIN', signIn, register, signOut, resetPassword, setSkinType }),
    [user, initializing, signIn, register, signOut, resetPassword, setSkinType],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
