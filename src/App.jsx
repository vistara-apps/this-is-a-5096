import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { EssayProvider } from './contexts/EssayContext'
import AppShell from './components/AppShell'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import EssayEditor from './pages/EssayEditor'
import ReviewsPage from './pages/ReviewsPage'

function App() {
  return (
    <AuthProvider>
      <EssayProvider>
        <div className="min-h-screen bg-bg">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={
              <AppShell>
                <Dashboard />
              </AppShell>
            } />
            <Route path="/essay/:id" element={
              <AppShell>
                <EssayEditor />
              </AppShell>
            } />
            <Route path="/reviews" element={
              <AppShell>
                <ReviewsPage />
              </AppShell>
            } />
          </Routes>
        </div>
      </EssayProvider>
    </AuthProvider>
  )
}

export default App