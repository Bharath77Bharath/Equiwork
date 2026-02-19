import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [role, setRole] = useState('worker')
    const [loginMethod, setLoginMethod] = useState('email')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(email, password)
            // Navigate based on fetched profile role from Firestore
            // The AuthContext will have the profile, but we use the toggle as fallback
            if (role === 'worker') navigate('/worker')
            else if (role === 'employer') navigate('/employer')
        } catch (err) {
            console.error(err)
            if (err.code === 'auth/user-not-found') {
                setError('No account found with this email. Please register first.')
            } else if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                setError('Incorrect password. Please try again.')
            } else {
                setError('Login failed. Please check your credentials.')
            }
        }
        setLoading(false)
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-logo">
                    <h1>EquiWork</h1>
                    <p>Fair Work & Fair Wage Platform</p>
                </div>

                {/* Role Toggle */}
                <div className="toggle-group" style={{ marginBottom: '24px' }}>
                    <button
                        className={`toggle-option ${role === 'worker' ? 'active' : ''}`}
                        onClick={() => setRole('worker')}
                    >
                        🔨 Worker
                    </button>
                    <button
                        className={`toggle-option ${role === 'employer' ? 'active' : ''}`}
                        onClick={() => setRole('employer')}
                    >
                        🏢 Employer
                    </button>
                </div>

                {/* Login Method Toggle */}
                <div className="toggle-group" style={{ marginBottom: '24px' }}>
                    <button
                        className={`toggle-option ${loginMethod === 'email' ? 'active' : ''}`}
                        onClick={() => setLoginMethod('email')}
                    >
                        📧 Email
                    </button>
                    <button
                        className={`toggle-option ${loginMethod === 'phone' ? 'active' : ''}`}
                        onClick={() => setLoginMethod('phone')}
                    >
                        📱 Phone
                    </button>
                </div>

                {error && (
                    <div className="banner banner-warning" style={{ marginBottom: '16px' }}>
                        <span className="banner-icon">⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label">
                            {loginMethod === 'email' ? '📧 Email Address' : '📱 Phone Number'}
                        </label>
                        <input
                            type={loginMethod === 'email' ? 'email' : 'tel'}
                            className="form-input"
                            placeholder={loginMethod === 'email' ? 'you@example.com' : '+91 98765 43210'}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">🔒 Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        style={{ marginTop: '8px' }}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : `Sign In as ${role === 'worker' ? 'Worker' : 'Employer'}`}
                    </button>
                </form>

                <div className="auth-footer">
                    Don't have an account?{' '}
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate('/register') }}>
                        Register here
                    </a>
                </div>
            </div>
        </div>
    )
}
