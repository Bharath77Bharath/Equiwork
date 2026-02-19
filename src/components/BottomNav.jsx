import { useNavigate, useLocation } from 'react-router-dom'

export default function BottomNav({ role }) {
    const navigate = useNavigate()
    const location = useLocation()
    const path = location.pathname

    const workerItems = [
        { icon: '🏠', label: 'Home', path: '/worker' },
        { icon: '💼', label: 'Jobs', path: '/worker' },
        { icon: '📊', label: 'Insights', path: '/worker' },
        { icon: '👤', label: 'Profile', path: '/profile' },
    ]

    const employerItems = [
        { icon: '🏠', label: 'Home', path: '/employer' },
        { icon: '➕', label: 'Post Job', path: '/post-job' },
        { icon: '📋', label: 'Jobs', path: '/employer' },
        { icon: '👤', label: 'Profile', path: '/profile' },
    ]

    const items = role === 'employer' ? employerItems : workerItems

    return (
        <nav className="bottom-nav">
            {items.map((item, i) => (
                <button
                    key={i}
                    className={`bottom-nav-item ${path === item.path ? 'active' : ''}`}
                    onClick={() => navigate(item.path)}
                >
                    <span className="nav-icon">{item.icon}</span>
                    {item.label}
                </button>
            ))}
        </nav>
    )
}
