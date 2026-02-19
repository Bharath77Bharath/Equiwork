export default function FairnessTag({ type }) {
    const config = {
        'long-distance': { icon: '📍', label: 'Long Distance', className: 'long-distance' },
        'late-night': { icon: '🌙', label: 'Late Night', className: 'late-night' },
        'fair-pay': { icon: '✅', label: 'Fair Pay', className: 'fair-pay' },
    }

    const tag = config[type]
    if (!tag) return null

    return (
        <span className={`fairness-tag ${tag.className}`}>
            {tag.icon} {tag.label}
        </span>
    )
}
