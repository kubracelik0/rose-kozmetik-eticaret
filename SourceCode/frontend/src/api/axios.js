import axios from 'axios'
import { auth } from '../firebase'

// Spring Boot arka ucunun adresi
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
})

// Giriş yapmış kullanıcının Firebase kimlik token'ını her isteğe ekle.
// getIdToken() süresi dolan token'ı kendisi yeniler.
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser
  if (user) {
    config.headers.Authorization = `Bearer ${await user.getIdToken()}`
  }
  return config
})

export default api
