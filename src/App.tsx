import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { Navbar } from './components/Navbar/Navbar'
import { UserProfileDemo } from './pages/demos/UserProfileDemo'
import { ProductDemo } from './pages/demos/ProductDemo'
import { Dashboard } from './components/Dashboard/Dashboard'
import { SettingsPanel } from './components/Settings/SettingsPanel'
import { DataVizDashboard } from './pages/DataVizDashboard'
import { TeamDashboard } from './components/TeamDashboard/TeamDashboard'
import { KanbanBoard } from './components/Kanban/KanbanBoard'
import { Feed } from './components/Feed/Feed'
import { AuthPage } from './pages/AuthPage'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <main className="min-h-screen pt-16">
          <Routes>
            <Route path="/" element={<Navigate to="/profiles" replace />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/profiles" element={<UserProfileDemo />} />
            <Route path="/products" element={<ProductDemo />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<SettingsPanel />} />
            <Route path="/analytics" element={<DataVizDashboard />} />
            <Route path="/team" element={<TeamDashboard />} />
            <Route path="/kanban" element={<KanbanBoard />} />
            <Route path="/feed" element={<Feed />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
