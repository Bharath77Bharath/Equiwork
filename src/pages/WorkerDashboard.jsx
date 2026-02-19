import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import BottomNav from '../components/BottomNav'
import FairnessTag from '../components/FairnessTag'
import PriorityScore from '../components/PriorityScore'
import EquityBanner from '../components/EquityBanner'
import ExplanationModal from '../components/ExplanationModal'

const AVAILABLE_JOBS = [
    {
        id: 1,
        skill: 'Plumbing',
        icon: '🔧',
        distance: '3.2 km',
        timeSlot: 'Day',
        pay: '₹850',
        tags: ['fair-pay'],
    },
    {
        id: 2,
        skill: 'Electrical Repair',
        icon: '⚡',
        distance: '7.8 km',
        timeSlot: 'Night',
        pay: '₹1,200',
        tags: ['long-distance', 'late-night'],
    },
    {
        id: 3,
        skill: 'Carpentry',
        icon: '🪚',
        distance: '2.1 km',
        timeSlot: 'Day',
        pay: '₹700',
        tags: ['fair-pay'],
    },
    {
        id: 4,
        skill: 'House Painting',
        icon: '🎨',
        distance: '6.5 km',
        timeSlot: 'Day',
        pay: '₹950',
        tags: ['long-distance'],
    },
]

const JOB_HISTORY = [
    { skill: 'Plumbing', date: 'Feb 15, 2026', earned: '₹800', status: 'Completed' },
    { skill: 'Electrical', date: 'Feb 12, 2026', earned: '₹1,100', status: 'Completed' },
    { skill: 'Plumbing', date: 'Feb 8, 2026', earned: '₹750', status: 'Completed' },
]

export default function WorkerDashboard() {
    const { userProfile, logout } = useAuth()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('jobs')
    const [modalOpen, setModalOpen] = useState(false)

    const userName = userProfile?.name || 'Worker'
    const userInitial = userName.charAt(0).toUpperCase()
    const priorityScore = userProfile?.priorityScore || 72

    const handleLogout = async () => {
        await logout()
        navigate('/')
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

            {/* Equity Boost Banner */}
            <EquityBanner
                type="success"
                message="🎉 Your priority score increased! You're eligible for premium jobs."
            />

            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-greeting">Good morning 👋</div>
                <div className="welcome-name">{userName}</div>
                <PriorityScore score={priorityScore} />
                <div className="welcome-stats">
                    <div className="welcome-stat">
                        <div className="welcome-stat-value">₹{userProfile?.totalEarnings || 0}</div>
                        <div className="welcome-stat-label">Earnings</div>
                    </div>
                    <div className="welcome-stat">
                        <div className="welcome-stat-value">{userProfile?.totalJobsCompleted || 0}</div>
                        <div className="welcome-stat-label">Jobs Done</div>
                    </div>
                    <div className="welcome-stat">
                        <div className="welcome-stat-value">4.8</div>
                        <div className="welcome-stat-label">Rating</div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="tab-group">
                <button
                    className={`tab-item ${activeTab === 'jobs' ? 'active' : ''}`}
                    onClick={() => setActiveTab('jobs')}
                >
                    💼 Available Jobs
                </button>
                <button
                    className={`tab-item ${activeTab === 'insights' ? 'active' : ''}`}
                    onClick={() => setActiveTab('insights')}
                >
                    📊 Insights
                </button>
                <button
                    className={`tab-item ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => setActiveTab('history')}
                >
                    📜 History
                </button>
            </div>

            {/* Available Jobs Tab */}
            {activeTab === 'jobs' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <h3 className="section-title" style={{ margin: 0 }}>Available Jobs</h3>
                        <button
                            className="btn btn-ghost btn-sm"
                            style={{ width: 'auto', fontSize: '0.8rem' }}
                            onClick={() => setModalOpen(true)}
                        >
                            💡 Why these?
                        </button>
                    </div>

                    {AVAILABLE_JOBS.map(job => (
                        <div className="job-card animate-in" key={job.id}>
                            <div className="job-card-header">
                                <div className="job-card-skill">{job.icon} {job.skill}</div>
                                <div className="job-card-pay">{job.pay}</div>
                            </div>
                            <div className="job-card-details">
                                <div className="job-card-detail">📍 {job.distance}</div>
                                <div className="job-card-detail">
                                    {job.timeSlot === 'Night' ? '🌙' : '☀️'} {job.timeSlot}
                                </div>
                            </div>
                            <div className="job-card-tags">
                                {job.tags.map(tag => (
                                    <FairnessTag key={tag} type={tag} />
                                ))}
                            </div>
                            <div className="job-card-actions">
                                <button className="btn btn-primary btn-sm">✓ Accept Job</button>
                                <button className="btn btn-outline btn-sm">View Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Fairness Insights Tab */}
            {activeTab === 'insights' && (
                <div>
                    <h3 className="section-title">Fairness Insights</h3>
                    <div className="insights-grid">
                        <div className="insight-card">
                            <div className="insight-icon">📅</div>
                            <div className="insight-value">{userProfile?.idleDays || 3}</div>
                            <div className="insight-label">Idle Days</div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">⭐</div>
                            <div className="insight-value">42%</div>
                            <div className="insight-label">Premium Access</div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">⚖️</div>
                            <div className="insight-value">
                                <span className="badge badge-green">✓ Equitable</span>
                            </div>
                            <div className="insight-label">Gender Equity</div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">🚀</div>
                            <div className="insight-value">{userProfile?.firstJobCompleted ? '100%' : '0%'}</div>
                            <div className="insight-label">First Job Done</div>
                        </div>
                    </div>

                    <h4 style={{ fontWeight: 700, marginBottom: '12px', marginTop: '8px' }}>Your First Job Progress</h4>
                    <div className="card" style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                                First Job {userProfile?.firstJobCompleted ? 'Completed ✅' : 'Pending ⏳'}
                            </span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: userProfile?.firstJobCompleted ? 'var(--green-600)' : 'var(--yellow-500)' }}>
                                {userProfile?.firstJobCompleted ? '100%' : '0%'}
                            </span>
                        </div>
                        <div className="progress-bar-container">
                            <div className="progress-bar-fill" style={{ width: userProfile?.firstJobCompleted ? '100%' : '0%' }} />
                        </div>
                    </div>

                    <h4 style={{ fontWeight: 700, marginBottom: '12px' }}>Premium Job Access</h4>
                    <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Premium Jobs</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--teal-600)' }}>42%</span>
                        </div>
                        <div className="progress-bar-container">
                            <div className="progress-bar-fill" style={{ width: '42%' }} />
                        </div>
                    </div>
                </div>
            )}

            {/* Job History Tab */}
            {activeTab === 'history' && (
                <div>
                    <h3 className="section-title">Job History</h3>
                    <div style={{ marginBottom: '16px' }}>
                        <div className="card" style={{ marginBottom: '12px', background: 'linear-gradient(135deg, var(--teal-50), var(--blue-50))' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--blue-900)' }}>₹{userProfile?.totalEarnings || 0}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Total Earned</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--teal-600)' }}>{userProfile?.totalJobsCompleted || 0}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Completed</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--green-600)' }}>₹0</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Avg per Job</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {JOB_HISTORY.map((job, i) => (
                        <div className="card animate-in" key={i} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>🔧 {job.skill}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '2px' }}>{job.date}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontWeight: 700, color: 'var(--teal-600)' }}>{job.earned}</div>
                                <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>{job.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Explanation Modal */}
            <ExplanationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Why am I seeing these jobs?">
                <p>Jobs are shown to you based on:</p>
                <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
                    <li><strong>Your skills</strong> – matched to job requirements</li>
                    <li><strong>Your location</strong> – closest jobs first</li>
                    <li><strong>Priority score</strong> – workers with fewer jobs get more visibility</li>
                    <li><strong>Fairness engine</strong> – ensures equal opportunity distribution</li>
                </ul>
                <p style={{ marginTop: '12px', fontStyle: 'italic' }}>
                    This system prevents monopolization and gives every worker a fair chance.
                </p>
            </ExplanationModal>

            <BottomNav role="worker" />
        </div>
    )
}
