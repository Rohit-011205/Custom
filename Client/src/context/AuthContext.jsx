import { createContext, useState, useEffect, useCallback } from 'react'
import { loginApi, registerApi, logoutApi, getMeApi } from '../api/authApi'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken')
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const res = await getMeApi()
        setUser(res.data.user)
      } catch {
        localStorage.removeItem('accessToken')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    initAuth()
  }, [])

  const login = useCallback(async (email, password) => {
    const res = await loginApi({ email, password })
    localStorage.setItem('accessToken', res.data.accessToken)
    setUser(res.data.user)
    return res.data.user
  }, [])

  const register = useCallback(async (formData) => {
    const res = await registerApi(formData)
    localStorage.setItem('accessToken', res.data.accessToken)
    setUser(res.data.user)
    return res.data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutApi()
    } catch {
      // clear client side regardless
    } finally {
      localStorage.removeItem('accessToken')
      setUser(null)
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}