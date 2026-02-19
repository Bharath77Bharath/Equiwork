export default function EquityBanner({ message, type = 'info' }) {
    const icons = { info: '🔔', success: '✅', warning: '⚠️' }
    const classMap = { info: 'banner-info', success: 'banner-success', warning: 'banner-warning' }

    return (
        <div className={`banner ${classMap[type]}`}>
            <span className="banner-icon">{icons[type]}</span>
            <span>{message}</span>
        </div>
    )
}
