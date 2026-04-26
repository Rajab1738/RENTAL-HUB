import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, AuthContext } from './context/AuthContext'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import ListingsPage from './pages/ListingsPage'
import PropertyDetailsPage from './pages/PropertyDetailsPage'
import ProfilePage from './pages/ProfilePage'
import AdminPanelPage from './pages/AdminPanelPage'
import { useContext } from 'react'

interface ProtectedRouteProps {
  children: JSX.Element
  allowedRoles?: string[]
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const auth = useContext(AuthContext)
  if (!auth || auth.loading) {
    return <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">Loading...</div>
  }
  if (!auth.user) {
    return <Navigate to="/auth" replace />
  }
  if (allowedRoles && !allowedRoles.includes(auth.user.role)) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/:id" element={<PropertyDetailsPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminPanelPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
