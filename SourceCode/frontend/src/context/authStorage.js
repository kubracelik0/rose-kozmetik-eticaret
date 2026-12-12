// Giriş yapan kullanıcı tarayıcıda saklanır.
// TODO (Firebase): Firebase eklenince X-User-* başlıkları yerine
//   Authorization: `Bearer ${await auth.currentUser.getIdToken()}` gönderilecek.

const KEY = 'rose-auth'

export function loadAuth() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null
  } catch {
    return null
  }
}

export function saveAuth(user) {
  if (user) localStorage.setItem(KEY, JSON.stringify(user))
  else localStorage.removeItem(KEY)
}

export async function getAuthHeaders(user = loadAuth()) {
  if (!user?.uid) return {}
  const headers = { 'X-User-Uid': user.uid }
  if (user.email) headers['X-User-Email'] = user.email
  // Türkçe karakterler HTTP başlığında sorun çıkarmasın diye kodlanır
  if (user.displayName) headers['X-User-Name'] = encodeURIComponent(user.displayName)
  return headers
}
