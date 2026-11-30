import axios from "axios"

// Base URL - Update this with your actual backend URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:9000"

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle 401 errors gracefully
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    const originalRequest = error.config
    const status = error.response?.status

    if (status === 401) {
      // Don't auto-redirect on login or signup credential rejection
      const isAuthEndpoint = originalRequest?.url?.includes("/auth/login") || originalRequest?.url?.includes("/auth/signup")
      
      if (!isAuthEndpoint) {
        const hadToken = !!localStorage.getItem("accessToken")
        localStorage.removeItem("accessToken")

        const currentPath = window.location.pathname
        if (hadToken && currentPath !== "/login" && currentPath !== "/register") {
          sessionStorage.setItem("redirectAfterLogin", currentPath)
          window.location.href = "/login"
        }
      }
    }
    return Promise.reject(error)
  }
)

export default api
