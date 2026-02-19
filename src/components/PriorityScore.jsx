export default function PriorityScore({ score }) {
    let level, className
    if (score >= 70) {
        level = 'High'
        className = 'priority-high'
    } else if (score >= 40) {
        level = 'Medium'
        className = 'priority-medium'
    } else {
        level = 'Low'
        className = 'priority-low'
    }

    return (
        <span className={`priority-indicator ${className}`}>
            ⚡ {level} Priority · {score}
        </span>
    )
}
