import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

// Attach JWT token to every request
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('wakeup_token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

// Handle 401 globally
api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('wakeup_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const authApi = {
  register: data => api.post('/auth/register', data),
  login:    data => api.post('/auth/login', data),
  me:       ()   => api.get('/auth/me'),
  update:   data => api.put('/auth/me', data),
  delete:   ()   => api.delete('/auth/me'),
}

// Alarms
export const alarmsApi = {
  getAll:  ()   => api.get('/alarms'),
  create:  data => api.post('/alarms', data),
  toggle:  id   => api.patch(`/alarms/${id}/toggle`),
  remove:  id   => api.delete(`/alarms/${id}`),
}
