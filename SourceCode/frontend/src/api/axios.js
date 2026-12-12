import axios from 'axios'
import { getAuthHeaders } from '../context/authStorage'

// Spring Boot arka ucunun adresi
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
})

// Giriş yapan kullanıcının bilgisini her isteğe ekle
api.interceptors.request.use(async (config) => {
  const headers = await getAuthHeaders()
  Object.entries(headers).forEach(([k, v]) => {
    config.headers[k] = v
  })
  return config
})

export default api
