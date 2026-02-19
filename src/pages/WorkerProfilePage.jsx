import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useAuth } from '../contexts/AuthContext'
import BottomNav from '../components/BottomNav'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function WorkerProfilePage() {
    const { userProfile } = useAuth()

    const userName = userProfile?.name || 'Worker'
    const userInitial = userName.charAt(0).toUpperCase()
    const userSkills = userProfile?.skills || ['Plumbing']
    const userLocation = userProfile?.location || 'Not set'

    const jobDistData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
            label: 'Jobs Completed',
            data: [4, 6, 3, 5],
            backgroundColor: ['#1E3A8A', '#14B8A6', '#3B82F6', '#0D9488'],
            borderRadius: 8,
            barThickness: 32,
        }],
    }

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { font: { family: 'Inter' } },
                grid: { color: '#F3F4F6' },
            },
            x: {
                ticks: { font: { family: 'Inter', weight: 600 } },
                grid: { display: false },
            },
        },
    }

    return (
        <div className="page-container">
            {/* Profile Header */}
            <div style={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)',
                borderRadius: '0 0 24px 24px',
                padding: '32px 20px 24px',
                color: 'white',
                textAlign: 'center',
                marginLeft: '-16px',
                marginRight: '-16px',
                marginBottom: '20px',
            }}>
                <div className="avatar-circle" style={{
                    width: '80px', height: '80px', fontSize: '2rem',
                    margin: '0 auto 12px',
                    background: 'rgba(255,255,255,0.2)',
                    border: '3px solid rgba(255,255,255,0.5)',
                }}>
                    {userInitial}
                </div>
                <h2 style={{ color: 'white', marginBottom: '4px' }}>{userName}</h2>
                <div style={{ opacity: 0.85, fontSize: '0.9rem' }}>
                    {userSkills.join(' & ')}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>📍 {userLocation}</span>
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                        {userProfile?.available !== false ? '🟢 Available' : '🔴 Unavailable'}
                    </span>
                </div>
            </div>

            {/* Skills */}
            <div className="card" style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '12px' }}>🛠️ Skills</h4>
                <div className="chip-group">
                    {userSkills.map(skill => (
                        <span key={skill} className="chip selected">{skill}</span>
                    ))}
                </div>
            </div>

            {/* Earnings Overview */}
            <div className="card" style={{ marginBottom: '16px', background: 'linear-gradient(135deg, var(--teal-50), var(--blue-50))' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '16px' }}>💰 Earnings Overview</h4>
                <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--blue-900)' }}>₹{userProfile?.totalEarnings || 0}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Total Earned</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--teal-600)' }}>₹0</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Avg / Job</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--green-600)' }}>{userProfile?.totalJobsCompleted || 0}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Jobs Done</div>
                    </div>
                </div>
            </div>

            {/* Fairness Score */}
            <div className="card" style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '16px' }}>⚖️ Fairness Score</h4>
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--green-500), var(--teal-500))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 12px',
                        color: 'white', fontSize: '2rem', fontWeight: 800,
                        boxShadow: '0 4px 16px rgba(20, 184, 166, 0.3)',
                    }}>
                        {userProfile?.priorityScore || 72}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--green-600)' }}>
                        {(userProfile?.priorityScore || 72) >= 70 ? 'High Priority' : 'Medium Priority'}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '4px' }}>
                        Your score reflects fair opportunity access
                    </div>
                </div>

                <div style={{ marginTop: '16px' }}>
                    {[
                        { label: 'Job Equity', value: 85 },
                        { label: 'Premium Access', value: 42 },
                        { label: 'Pay Fairness', value: 91 },
                    ].map((metric, i) => (
                        <div key={i} style={{ marginBottom: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>{metric.label}</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{metric.value}%</span>
                            </div>
                            <div className="progress-bar-container">
                                <div className="progress-bar-fill" style={{ width: `${metric.value}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Job Distribution Graph */}
            <div className="chart-card" style={{ marginBottom: '16px' }}>
                <div className="chart-title">📊 Job Distribution (This Month)</div>
                <Bar data={jobDistData} options={chartOptions} />
            </div>

            {/* Badges */}
            <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '12px' }}>🏆 Badges & Achievements</h4>

                <div className="achievement-badge animate-in">
                    <div className="achievement-icon gold">🎯</div>
                    <div>
                        <div className="achievement-title">First Job Completed</div>
                        <div className="achievement-desc">Completed your first job on the platform</div>
                    </div>
                </div>

                <div className="achievement-badge animate-in">
                    <div className="achievement-icon teal">💰</div>
                    <div>
                        <div className="achievement-title">Fair Compensation Eligible</div>
                        <div className="achievement-desc">Received fair pay for distance & night work</div>
                    </div>
                </div>

                <div className="achievement-badge animate-in">
                    <div className="achievement-icon blue">⚖️</div>
                    <div>
                        <div className="achievement-title">Equity Priority</div>
                        <div className="achievement-desc">Prioritized for premium jobs based on fairness score</div>
                    </div>
                </div>
            </div>

            <BottomNav role="worker" />
        </div>
    )
}
