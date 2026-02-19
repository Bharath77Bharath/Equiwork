import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const SKILLS = [
    'Plumbing', 'Electrical', 'Carpentry', 'Painting',
    'Domestic Work', 'Construction', 'Welding', 'Masonry',
    'Cleaning', 'Gardening', 'Driving', 'Cooking'
]

export default function RegisterPage() {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [role, setRole] = useState('worker')
    const [selectedSkills, setSelectedSkills] = useState([])
    const [experience, setExperience] = useState('new')
    const [available, setAvailable] = useState(true)
    const [employerType, setEmployerType] = useState('household')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    // Form fields
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [gender, setGender] = useState('')
    const [location, setLocation] = useState('')

    const toggleSkill = (skill) => {
        setSelectedSkills(prev =>
            prev.includes(skill)
                ? prev.filter(s => s !== skill)
                : [...prev, skill]
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Please fill in all required fields.')
            setLoading(false)
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.')
            setLoading(false)
            return
        }

        try {
            const profileData = {
                name: name.trim(),
                role,
                location: location.trim(),
            }

            if (role === 'worker') {
                profileData.gender = gender
                profileData.skills = selectedSkills
                profileData.experienceLevel = experience
                profileData.available = available
                profileData.idleDays = 0
                profileData.premiumJobCount = 0
            } else {
                profileData.employerType = employerType
            }

            await register(email, password, profileData)

            if (role === 'worker') navigate('/worker')
            else navigate('/employer')
        } catch (err) {
            console.error(err)
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already registered. Please log in instead.')
            } else if (err.code === 'auth/weak-password') {
                setError('Password is too weak. Please use at least 6 characters.')
            } else if (err.code === 'auth/invalid-email') {
                setError('Please enter a valid email address.')
            } else {
                setError('Registration failed. Please try again.')
            }
        }
        setLoading(false)
    }

    return (
        <div className="auth-container" style={{ padding: '20px', alignItems: 'flex-start', paddingTop: '40px' }}>
            <div className="auth-card" style={{ maxWidth: '480px' }}>
                <div className="auth-logo">
                    <h1>Join EquiWork</h1>
                    <p>Create your account to get started</p>
                </div>

                {/* Role Toggle */}
                <div className="toggle-group" style={{ marginBottom: '24px' }}>
                    <button
                        className={`toggle-option ${role === 'worker' ? 'active' : ''}`}
                        onClick={() => setRole('worker')}
                    >
                        🔨 I'm a Worker
                    </button>
                    <button
                        className={`toggle-option ${role === 'employer' ? 'active' : ''}`}
                        onClick={() => setRole('employer')}
                    >
                        🏢 I'm an Employer
                    </button>
                </div>

                {error && (
                    <div className="banner banner-warning" style={{ marginBottom: '16px' }}>
                        <span className="banner-icon">⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Common Fields */}
                    <div className="form-group">
                        <label className="form-label">👤 Full Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">📧 Email</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="you@example.com"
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
                            placeholder="Create a password (min 6 characters)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {/* Worker-specific fields */}
                    {role === 'worker' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">⚥ Gender</label>
                                <select
                                    className="form-input form-select"
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                >
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                    <option value="prefer-not">Prefer not to say</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">🛠️ Skills (select all that apply)</label>
                                <div className="chip-group">
                                    {SKILLS.map(skill => (
                                        <button
                                            type="button"
                                            key={skill}
                                            className={`chip ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                                            onClick={() => toggleSkill(skill)}
                                        >
                                            {selectedSkills.includes(skill) && '✓ '}{skill}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">📍 Location</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="City or area name"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">📊 Experience Level</label>
                                <div className="toggle-group">
                                    <button
                                        type="button"
                                        className={`toggle-option ${experience === 'new' ? 'active' : ''}`}
                                        onClick={() => setExperience('new')}
                                    >
                                        🆕 New Worker
                                    </button>
                                    <button
                                        type="button"
                                        className={`toggle-option ${experience === 'experienced' ? 'active' : ''}`}
                                        onClick={() => setExperience('experienced')}
                                    >
                                        ⭐ Experienced
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">🟢 Availability</label>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '14px 16px',
                                        borderRadius: 'var(--radius-md)',
                                        background: available ? 'var(--green-50)' : 'var(--gray-100)',
                                        border: `2px solid ${available ? 'var(--green-500)' : 'var(--gray-300)'}`,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                    }}
                                    onClick={() => setAvailable(!available)}
                                >
                                    <div style={{
                                        width: '44px', height: '24px', borderRadius: '12px',
                                        background: available ? 'var(--green-500)' : 'var(--gray-300)',
                                        position: 'relative', transition: 'all 0.2s ease',
                                    }}>
                                        <div style={{
                                            width: '20px', height: '20px', borderRadius: '50%',
                                            background: 'white', position: 'absolute', top: '2px',
                                            left: available ? '22px' : '2px',
                                            transition: 'all 0.2s ease',
                                            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                                        }} />
                                    </div>
                                    <span style={{ fontWeight: 600, color: available ? 'var(--green-600)' : 'var(--gray-500)' }}>
                                        {available ? 'Available for Work' : 'Not Available'}
                                    </span>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Employer-specific fields */}
                    {role === 'employer' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">🏢 Type</label>
                                <div className="toggle-group">
                                    <button
                                        type="button"
                                        className={`toggle-option ${employerType === 'household' ? 'active' : ''}`}
                                        onClick={() => setEmployerType('household')}
                                    >
                                        🏠 Household
                                    </button>
                                    <button
                                        type="button"
                                        className={`toggle-option ${employerType === 'business' ? 'active' : ''}`}
                                        onClick={() => setEmployerType('business')}
                                    >
                                        🏢 Business
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">📍 Location</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="City or area name"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        style={{ marginTop: '12px' }}
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account?{' '}
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login') }}>
                        Sign in
                    </a>
                </div>
            </div>
        </div>
    )
}
