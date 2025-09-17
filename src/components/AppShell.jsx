import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from './Button'
import { PenTool, Home, FileText, Users, Settings, LogOut } from 'lucide-react'

const AppShell = ({ children, variant = 'withSidebar' }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navigationItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/reviews', icon: Users, label: 'Reviews' },
  ]

  if (!user) {
    navigate('/')
    return null
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border shadow-card">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <PenTool className="h-8 w-8 text-coral-500" />
              <h1 className="text-xl font-semibold text-textPrimary">EssayCraft AI</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-textSecondary">
                {user.displayName} ({user.subscriptionTier})
              </span>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {variant === 'withSidebar' && (
          <aside className="w-64 bg-surface border-r border-border min-h-screen">
            <nav className="p-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                    location.pathname === item.path
                      ? 'bg-coral-500 text-white'
                      : 'text-textSecondary hover:bg-bg hover:text-textPrimary'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell