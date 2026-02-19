import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import WorkerDashboard from './pages/WorkerDashboard'
import EmployerDashboard from './pages/EmployerDashboard'
import PostJobPage from './pages/PostJobPage'
import AdminDashboard from './pages/AdminDashboard'
import WorkerProfilePage from './pages/WorkerProfilePage'

// Protected route component
function ProtectedRoute({ children, allowedRole }) {
    const { currentUser, userProfile, loading } = useAuth()

    if (loading) {
        return (
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '100vh', flexDirection: 'column', gap: '12px',
            }}>
                <div style={{ fontSize: '2rem' }}>⏳</div>
                <div style={{ fontWeight: 600, color: 'var(--gray-500)' }}>Loading...</div>
            </div>
        )
    }

    if (!currentUser) {
        return <Navigate to="/login" />
    }

    if (allowedRole && userProfile?.role !== allowedRole) {
        return <Navigate to={userProfile?.role === 'worker' ? '/worker' : '/employer'} />
    }

    return children
}

function App() {
    const { currentUser, userProfile } = useAuth()

    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={
                currentUser ? <Navigate to={userProfile?.role === 'worker' ? '/worker' : '/employer'} /> : <LoginPage />
            } />
            <Route path="/register" element={
                currentUser ? <Navigate to={userProfile?.role === 'worker' ? '/worker' : '/employer'} /> : <RegisterPage />
            } />
            <Route path="/worker" element={
                <ProtectedRoute allowedRole="worker"><WorkerDashboard /></ProtectedRoute>
            } />
            <Route path="/employer" element={
                <ProtectedRoute allowedRole="employer"><EmployerDashboard /></ProtectedRoute>
            } />
            <Route path="/post-job" element={
                <ProtectedRoute allowedRole="employer"><PostJobPage /></ProtectedRoute>
            } />
            <Route path="/admin" element={
                <ProtectedRoute><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/profile" element={
                <ProtectedRoute><WorkerProfilePage /></ProtectedRoute>
            } />
        </Routes>
    )
}

export default App
