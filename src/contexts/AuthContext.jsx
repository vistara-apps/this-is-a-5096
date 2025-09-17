import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('essaycraft_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login - in real app, this would call an API
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      displayName: email.split('@')[0],
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('essaycraft_user', JSON.stringify(mockUser))
    return mockUser
  }

  const register = async (email, password, displayName) => {
    // Simulate registration
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      displayName,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('essaycraft_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('essaycraft_user')
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}