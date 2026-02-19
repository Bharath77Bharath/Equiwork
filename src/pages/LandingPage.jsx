import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
    const navigate = useNavigate()

    return (
        <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
            {/* Hero Section */}
            <div className="hero-section">
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.8, marginBottom: '8px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        🌍 SDG 10 · Reduced Inequalities
                    </div>
                    <h1 className="hero-title">Fair Work.<br />Fair Opportunity.</h1>
                    <p className="hero-subtitle">
                        Every worker deserves equal access to jobs regardless of gender, experience, or background. EquiWork ensures fairness.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-white" onClick={() => navigate('/register')}>
                            🔨 Find Work
                        </button>
                        <button className="btn btn-outline-white" onClick={() => navigate('/register')}>
                            📋 Post a Job
                        </button>
                    </div>
                </div>
            </div>

            {/* How It Works */}
            <div className="steps-section">
                <h2 className="section-title" style={{ textAlign: 'center' }}>How It Works</h2>
                <p className="section-subtitle" style={{ textAlign: 'center' }}>Simple, transparent, fair</p>
                <div className="step-list">
                    <div className="step-item animate-in">
                        <div className="step-number">1</div>
                        <div className="step-content">
                            <h4>Sign Up & Share Skills</h4>
                            <p>Register as a worker or employer. Workers list their skills, location, and availability.</p>
                        </div>
                    </div>
                    <div className="step-item animate-in">
                        <div className="step-number">2</div>
                        <div className="step-content">
                            <h4>Fair Matching</h4>
                            <p>Our system matches jobs using blind, bias-free algorithms that prioritize fairness over ratings.</p>
                        </div>
                    </div>
                    <div className="step-item animate-in">
                        <div className="step-number">3</div>
                        <div className="step-content">
                            <h4>Work & Earn Fairly</h4>
                            <p>Get fair compensation with distance and night-work adjustments. Track your earnings transparently.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Impact Metrics */}
            <div className="impact-section">
                <h2 className="section-title" style={{ textAlign: 'center' }}>Our Impact</h2>
                <p className="section-subtitle" style={{ textAlign: 'center' }}>Measurable progress toward equality</p>
                <div className="kpi-grid">
                    <div className="kpi-card animate-in">
                        <div className="kpi-icon">🚀</div>
                        <div className="kpi-value">92%</div>
                        <div className="kpi-label">First Job Access Rate</div>
                    </div>
                    <div className="kpi-card animate-in">
                        <div className="kpi-icon">👩</div>
                        <div className="kpi-value">47%</div>
                        <div className="kpi-label">Women Participation</div>
                    </div>
                    <div className="kpi-card animate-in">
                        <div className="kpi-icon">⚖️</div>
                        <div className="kpi-value">68%</div>
                        <div className="kpi-label">Premium Job Equity</div>
                    </div>
                    <div className="kpi-card animate-in">
                        <div className="kpi-icon">💰</div>
                        <div className="kpi-value">₹8.2L</div>
                        <div className="kpi-label">Fair Wages Paid</div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="testimonials-section">
                <h2 className="section-title" style={{ textAlign: 'center' }}>Stories of Change</h2>
                <div className="testimonial-card animate-in">
                    <div className="testimonial-text">
                        "I got my first plumbing job within 2 days of registering. Before EquiWork, experienced workers took all the opportunities."
                    </div>
                    <div className="testimonial-author">Ravi Kumar</div>
                    <div className="testimonial-role">Plumber · New Worker</div>
                </div>
                <div className="testimonial-card animate-in">
                    <div className="testimonial-text">
                        "As a woman electrician, I always faced bias. EquiWork's blind matching gave me a fair chance to prove my skills."
                    </div>
                    <div className="testimonial-author">Priya Sharma</div>
                    <div className="testimonial-role">Electrician · 3 Years Experience</div>
                </div>
                <div className="testimonial-card animate-in">
                    <div className="testimonial-text">
                        "I hired a fantastic domestic helper through EquiWork. The platform ensured fair compensation which I fully support."
                    </div>
                    <div className="testimonial-author">Arjun Mehta</div>
                    <div className="testimonial-role">Employer · Household</div>
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-brand">EquiWork</div>
                <div className="footer-links">
                    <a href="#">About</a>
                    <a href="#">How It Works</a>
                    <a href="#">Contact</a>
                    <a href="#">Privacy Policy</a>
                </div>
                <div className="footer-sdg">
                    🌐 Aligned with UN SDG 10 · Reduced Inequalities
                </div>
                <div style={{ marginTop: '16px', fontSize: '0.75rem', color: '#6B7280' }}>
                    © 2026 EquiWork. Fair Work for All.
                </div>
            </footer>
        </div>
    )
}
