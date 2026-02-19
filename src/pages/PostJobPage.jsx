import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const SKILLS = [
    'Plumbing', 'Electrical', 'Carpentry', 'Painting',
    'Domestic Work', 'Construction', 'Welding', 'Masonry',
    'Cleaning', 'Gardening', 'Driving', 'Cooking'
]

export default function PostJobPage() {
    const navigate = useNavigate()
    const [submitted, setSubmitted] = useState(false)
    const [skill, setSkill] = useState('')
    const [timeSlot, setTimeSlot] = useState('day')
    const [pay, setPay] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    // Fairness analysis logic
    const distance = 7.2
    const isLongDistance = distance > 5
    const isLateNight = timeSlot === 'night'
    const basePay = parseInt(pay) || 800
    let suggestedPay = basePay
    if (isLongDistance) suggestedPay += 100
    if (isLateNight) suggestedPay += 150
    const fairnessScore = isLongDistance && isLateNight ? 'yellow' : isLongDistance || isLateNight ? 'yellow' : 'green'
    const scoreValue = fairnessScore === 'green' ? 92 : fairnessScore === 'yellow' ? 64 : 35

    return (
        <div className="page-container">
            {/* Top Bar */}
            <div className="top-bar">
                <button className="btn btn-ghost btn-sm" style={{ width: 'auto' }} onClick={() => navigate('/employer')}>
                    ← Back
                </button>
                <span className="top-bar-title">Post Job</span>
                <div style={{ width: '40px' }}></div>
            </div>

            {!submitted ? (
                <form onSubmit={handleSubmit}>
                    <div className="card" style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontWeight: 700, marginBottom: '20px' }}>Job Details</h3>

                        <div className="form-group">
                            <label className="form-label">🛠️ Skill Required</label>
                            <select
                                className="form-input form-select"
                                value={skill}
                                onChange={(e) => setSkill(e.target.value)}
                            >
                                <option value="">Select a skill</option>
                                {SKILLS.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">📍 Location</label>
                            <input type="text" className="form-input" placeholder="Enter job location" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">⏰ Time Slot</label>
                            <div className="toggle-group">
                                <button
                                    type="button"
                                    className={`toggle-option ${timeSlot === 'day' ? 'active' : ''}`}
                                    onClick={() => setTimeSlot('day')}
                                >
                                    ☀️ Day Shift
                                </button>
                                <button
                                    type="button"
                                    className={`toggle-option ${timeSlot === 'night' ? 'active' : ''}`}
                                    onClick={() => setTimeSlot('night')}
                                >
                                    🌙 Night Shift
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">💰 Offered Pay (₹)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="e.g., 800"
                                value={pay}
                                onChange={(e) => setPay(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg">
                        📋 Post Job & Analyze Fairness
                    </button>
                </form>
            ) : (
                /* Fairness Analysis Card */
                <div className="animate-in">
                    <div className="banner banner-success" style={{ marginBottom: '20px' }}>
                        <span className="banner-icon">✅</span>
                        <span>Job posted successfully! Review the fairness analysis below.</span>
                    </div>

                    <div className="fairness-analysis">
                        <h3 style={{ textAlign: 'center', fontWeight: 700, marginBottom: '4px' }}>Fairness Analysis</h3>
                        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '16px' }}>
                            Automated fairness check for this job posting
                        </p>

                        {/* Score Circle */}
                        <div className={`fairness-score-circle ${fairnessScore}`}>
                            {scoreValue}
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '0.85rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '20px' }}>
                            {fairnessScore === 'green' ? '✅ Fair Job' : fairnessScore === 'yellow' ? '⚠️ Adjustments Recommended' : '❌ Unfair Conditions'}
                        </div>

                        {/* Details */}
                        <div className="fairness-detail">
                            <span style={{ color: 'var(--gray-600)' }}>📍 Distance Calculated</span>
                            <span style={{ fontWeight: 700 }}>{distance} km</span>
                        </div>
                        <div className="fairness-detail">
                            <span style={{ color: 'var(--gray-600)' }}>🚗 Long Distance</span>
                            <span style={{ fontWeight: 700, color: isLongDistance ? 'var(--yellow-500)' : 'var(--green-600)' }}>
                                {isLongDistance ? 'Yes' : 'No'}
                            </span>
                        </div>
                        <div className="fairness-detail">
                            <span style={{ color: 'var(--gray-600)' }}>🌙 Late Night</span>
                            <span style={{ fontWeight: 700, color: isLateNight ? 'var(--yellow-500)' : 'var(--green-600)' }}>
                                {isLateNight ? 'Detected' : 'No'}
                            </span>
                        </div>
                        <div className="fairness-detail">
                            <span style={{ color: 'var(--gray-600)' }}>💰 Original Pay</span>
                            <span style={{ fontWeight: 700 }}>₹{basePay}</span>
                        </div>
                        <div className="fairness-detail">
                            <span style={{ color: 'var(--gray-600)' }}>💡 Suggested Pay</span>
                            <span style={{ fontWeight: 700, color: 'var(--teal-600)', fontSize: '1.1rem' }}>₹{suggestedPay}</span>
                        </div>

                        {(isLongDistance || isLateNight) && (
                            <div className="fairness-explanation">
                                💡 {isLongDistance && isLateNight
                                    ? 'This job includes long-distance travel and late-night hours. An additional ₹250 compensation is recommended for fairness.'
                                    : isLongDistance
                                        ? 'This job includes long-distance travel. An additional ₹100 travel compensation is recommended.'
                                        : 'This job requires late-night work. An additional ₹150 night-shift premium is recommended.'}
                            </div>
                        )}
                    </div>

                    <button
                        className="btn btn-secondary btn-lg"
                        style={{ marginTop: '20px' }}
                        onClick={() => navigate('/employer')}
                    >
                        ← Back to Dashboard
                    </button>
                </div>
            )}

            <BottomNav role="employer" />
        </div>
    )
}
