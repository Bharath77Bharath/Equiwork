import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import BottomNav from '../components/BottomNav'
import FairnessTag from '../components/FairnessTag'

const POSTED_JOBS = [
    { id: 1, skill: 'Plumbing', status: 'Open', pay: '₹850', applicants: 3, tags: ['fair-pay'], location: 'Koramangala' },
    { id: 2, skill: 'Electrical Repair', status: 'Accepted', pay: '₹1,200', applicants: 5, tags: ['long-distance', 'late-night'], location: 'Whitefield' },
    { id: 3, skill: 'House Painting', status: 'Completed', pay: '₹950', applicants: 4, tags: ['long-distance'], location: 'HSR Layout' },
]

const APPLICANTS = [
    { id: 'A1', skillMatch: 94, distance: '2.3 km', availability: 'Available', priority: 82 },
    { id: 'A2', skillMatch: 87, distance: '4.1 km', availability: 'Available', priority: 65 },
    { id: 'A3', skillMatch: 91, distance: '6.8 km', availability: 'Busy until 3PM', priority: 73 },
]

export default function EmployerDashboard() {
    const { userProfile, logout } = useAuth()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('posted')
    const [selectedJob, setSelectedJob] = useState(null)
    const [revealedWorker, setRevealedWorker] = useState(null)

    const userName = userProfile?.name || 'Employer'
    const userInitial = userName.charAt(0).toUpperCase()

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    const getStatusBadge = (status) => {
        const map = {
            'Open': 'status-open',
            'Accepted': 'status-accepted',
            'Completed': 'status-completed',
        }
        return <span className={`badge ${map[status]}`}>{status}</span>
    }

    return (
        <div className="page-container">
            {/* Top Bar */}
            <div className="top-bar">
                <span className="top-bar-title">EquiWork</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                        className="btn btn-ghost btn-sm"
                        style={{ width: 'auto', fontSize: '0.75rem', padding: '6px 10px', minHeight: 'auto' }}
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                    <div className="avatar-circle">{userInitial}</div>
                </div>
            </div>

            {/* Welcome */}
            <div className="welcome-section" style={{ marginBottom: '20px' }}>
                <div className="welcome-greeting">Welcome back 👋</div>
                <div className="welcome-name">{userName}</div>
                <div style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: '4px' }}>
                    {userProfile?.employerType === 'business' ? '🏢 Business' : '🏠 Household'} · {userProfile?.location || 'Location not set'}
                </div>
            </div>

            {/* Post Job CTA */}
            <button
                className="btn btn-primary btn-lg"
                style={{ marginBottom: '20px' }}
                onClick={() => navigate('/post-job')}
            >
                ➕ Post a New Job
            </button>

            {/* Tabs */}
            <div className="tab-group">
                <button
                    className={`tab-item ${activeTab === 'posted' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('posted'); setSelectedJob(null); setRevealedWorker(null) }}
                >
                    📋 Posted Jobs
                </button>
                <button
                    className={`tab-item ${activeTab === 'applicants' ? 'active' : ''}`}
                    onClick={() => setActiveTab('applicants')}
                >
                    👥 Applicants
                </button>
            </div>

            {/* Posted Jobs */}
            {activeTab === 'posted' && (
                <div>
                    <h3 className="section-title">Your Posted Jobs</h3>
                    {POSTED_JOBS.map(job => (
                        <div className="job-card animate-in" key={job.id}>
                            <div className="job-card-header">
                                <div>
                                    <div className="job-card-skill">🔧 {job.skill}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '2px' }}>📍 {job.location}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div className="job-card-pay">{job.pay}</div>
                                    <div style={{ marginTop: '4px' }}>{getStatusBadge(job.status)}</div>
                                </div>
                            </div>
                            <div className="job-card-tags">
                                {job.tags.map(tag => <FairnessTag key={tag} type={tag} />)}
                            </div>
                            {job.status === 'Open' && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                                        {job.applicants} applicants
                                    </span>
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        style={{ width: 'auto' }}
                                        onClick={() => { setSelectedJob(job); setActiveTab('applicants'); setRevealedWorker(null) }}
                                    >
                                        View Applicants
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Blind Applicant View */}
            {activeTab === 'applicants' && (
                <div>
                    <h3 className="section-title">Applicants – Blind View</h3>

                    {/* Blind Matching Notice */}
                    <div className="blind-note" style={{ marginBottom: '16px' }}>
                        <span>🔒</span>
                        <span>
                            This platform uses <strong>blind matching</strong> to prevent bias.
                            Name, gender, ratings, and experience are hidden until you select a worker.
                        </span>
                    </div>

                    {!revealedWorker ? (
                        <>
                            {APPLICANTS.map(applicant => (
                                <div className="blind-card animate-in" key={applicant.id}>
                                    <div className="blind-card-header">
                                        <span style={{ fontWeight: 700, color: 'var(--gray-900)' }}>
                                            Applicant #{applicant.id}
                                        </span>
                                        <span className={`priority-indicator ${applicant.priority >= 70 ? 'priority-high' :
                                                applicant.priority >= 40 ? 'priority-medium' : 'priority-low'
                                            }`} style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                                            ⚡ {applicant.priority}
                                        </span>
                                    </div>

                                    {/* Visible Fields */}
                                    <div className="blind-field">
                                        <span className="blind-field-label">Skill Match</span>
                                        <span className="blind-field-value" style={{ color: 'var(--green-600)' }}>
                                            {applicant.skillMatch}%
                                        </span>
                                    </div>
                                    <div className="blind-field">
                                        <span className="blind-field-label">Distance</span>
                                        <span className="blind-field-value">{applicant.distance}</span>
                                    </div>
                                    <div className="blind-field">
                                        <span className="blind-field-label">Availability</span>
                                        <span className="blind-field-value">{applicant.availability}</span>
                                    </div>

                                    {/* Hidden Fields */}
                                    <div className="blind-field">
                                        <span className="blind-field-label">Name</span>
                                        <span className="blind-hidden-field">🔒 Hidden</span>
                                    </div>
                                    <div className="blind-field">
                                        <span className="blind-field-label">Gender</span>
                                        <span className="blind-hidden-field">🔒 Hidden</span>
                                    </div>
                                    <div className="blind-field">
                                        <span className="blind-field-label">Rating</span>
                                        <span className="blind-hidden-field">🔒 Hidden</span>
                                    </div>
                                    <div className="blind-field">
                                        <span className="blind-field-label">Experience</span>
                                        <span className="blind-hidden-field">🔒 Hidden</span>
                                    </div>

                                    <button
                                        className="btn btn-primary btn-sm"
                                        style={{ marginTop: '12px' }}
                                        onClick={() => setRevealedWorker(applicant)}
                                    >
                                        ✓ Select This Worker
                                    </button>
                                </div>
                            ))}
                        </>
                    ) : (
                        /* Revealed Worker Profile */
                        <div className="card card-elevated animate-in">
                            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                                <div className="avatar-circle" style={{ width: '64px', height: '64px', fontSize: '1.5rem', margin: '0 auto 12px' }}>
                                    P
                                </div>
                                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Priya Sharma</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Electrician · 3 Years Experience</div>
                                <span className="badge badge-green" style={{ marginTop: '8px' }}>Female Worker</span>
                            </div>

                            <div className="blind-field">
                                <span className="blind-field-label">Skill Match</span>
                                <span className="blind-field-value" style={{ color: 'var(--green-600)' }}>{revealedWorker.skillMatch}%</span>
                            </div>
                            <div className="blind-field">
                                <span className="blind-field-label">Distance</span>
                                <span className="blind-field-value">{revealedWorker.distance}</span>
                            </div>
                            <div className="blind-field">
                                <span className="blind-field-label">Rating</span>
                                <span className="blind-field-value">⭐ 4.7 / 5</span>
                            </div>
                            <div className="blind-field">
                                <span className="blind-field-label">Jobs Done</span>
                                <span className="blind-field-value">24</span>
                            </div>
                            <div className="blind-field">
                                <span className="blind-field-label">Priority Score</span>
                                <span className="blind-field-value">
                                    <span className="priority-indicator priority-high" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                                        ⚡ {revealedWorker.priority}
                                    </span>
                                </span>
                            </div>

                            <div className="btn-group" style={{ marginTop: '16px' }}>
                                <button className="btn btn-primary btn-sm">📞 Contact Worker</button>
                                <button className="btn btn-outline btn-sm" onClick={() => setRevealedWorker(null)}>
                                    ← Back
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <BottomNav role="employer" />
        </div>
    )
}
