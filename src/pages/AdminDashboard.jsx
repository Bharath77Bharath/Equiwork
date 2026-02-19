import { useEffect, useRef, useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar, Pie } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

export default function AdminDashboard() {
    const [period, setPeriod] = useState('monthly')

    const barData = {
        labels: ['Top 20%', 'Middle 60%', 'Bottom 20%'],
        datasets: [{
            label: 'High-Value Jobs (%)',
            data: [32, 48, 20],
            backgroundColor: ['#1E3A8A', '#14B8A6', '#3B82F6'],
            borderRadius: 8,
            barThickness: 40,
        }],
    }

    const barOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: { display: false },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: { callback: (v) => v + '%', font: { family: 'Inter' } },
                grid: { color: '#F3F4F6' },
            },
            x: {
                ticks: { font: { family: 'Inter', weight: 600 } },
                grid: { display: false },
            },
        },
    }

    const pieData = {
        labels: ['Women', 'Men', 'Other'],
        datasets: [{
            data: [47, 50, 3],
            backgroundColor: ['#14B8A6', '#1E3A8A', '#6B7280'],
            borderWidth: 0,
        }],
    }

    const pieOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { font: { family: 'Inter', size: 12 }, padding: 16 },
            },
        },
    }

    const incomeVarianceData = {
        labels: ['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Domestic'],
        datasets: [
            {
                label: 'Avg Income (₹)',
                data: [720, 890, 680, 750, 550],
                backgroundColor: '#1E3A8A',
                borderRadius: 6,
                barThickness: 24,
            },
            {
                label: 'Top Earner (₹)',
                data: [1200, 1500, 1100, 1300, 900],
                backgroundColor: '#14B8A6',
                borderRadius: 6,
                barThickness: 24,
            },
        ],
    }

    const incomeOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { font: { family: 'Inter', size: 11 }, padding: 12 },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { callback: (v) => '₹' + v, font: { family: 'Inter' } },
                grid: { color: '#F3F4F6' },
            },
            x: {
                ticks: { font: { family: 'Inter', size: 10, weight: 600 } },
                grid: { display: false },
            },
        },
    }

    return (
        <div className="page-container wide" style={{ paddingBottom: '40px' }}>
            {/* Top Bar */}
            <div className="top-bar">
                <span className="top-bar-title">Admin Analytics</span>
                <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #1E3A8A, #0D9488)' }}>A</div>
            </div>

            {/* Period Toggle */}
            <div className="toggle-group" style={{ marginBottom: '20px' }}>
                {['weekly', 'monthly', 'yearly'].map(p => (
                    <button
                        key={p}
                        className={`toggle-option ${period === p ? 'active' : ''}`}
                        onClick={() => setPeriod(p)}
                    >
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                ))}
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid" style={{ marginBottom: '24px' }}>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">📊</div>
                    <div className="kpi-value">32%</div>
                    <div className="kpi-label">High-Value Jobs by Top 20%</div>
                </div>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">🚀</div>
                    <div className="kpi-value">92%</div>
                    <div className="kpi-label">First Job Access Rate</div>
                </div>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">👩</div>
                    <div className="kpi-value">47%</div>
                    <div className="kpi-label">Women in Premium Jobs</div>
                </div>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">💰</div>
                    <div className="kpi-value">₹142</div>
                    <div className="kpi-label">Income Variance (Avg)</div>
                </div>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">🌙</div>
                    <div className="kpi-value">88%</div>
                    <div className="kpi-label">Late Night Compensation</div>
                </div>
                <div className="kpi-card animate-in">
                    <div className="kpi-icon">⚖️</div>
                    <div className="kpi-value">76</div>
                    <div className="kpi-label">Fairness Index Score</div>
                </div>
            </div>

            {/* Charts */}
            <div className="chart-card animate-in">
                <div className="chart-title">📊 High-Value Job Distribution</div>
                <Bar data={barData} options={barOptions} />
            </div>

            <div className="chart-card animate-in">
                <div className="chart-title">👥 Gender Participation in Premium Jobs</div>
                <Pie data={pieData} options={pieOptions} />
            </div>

            <div className="chart-card animate-in">
                <div className="chart-title">💰 Income Variance Within Skill Groups</div>
                <Bar data={incomeVarianceData} options={incomeOptions} />
            </div>

            {/* Progress Indicators */}
            <div className="card" style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '16px' }}>📈 Platform Health Indicators</h4>

                {[
                    { label: 'First Job Access Rate', value: 92, color: 'var(--green-500)' },
                    { label: 'Women Participation %', value: 47, color: 'var(--teal-500)' },
                    { label: 'Late Night Compensation', value: 88, color: 'var(--blue-500)' },
                    { label: 'Income Equality Index', value: 76, color: 'var(--blue-900)' },
                ].map((metric, i) => (
                    <div key={i} style={{ marginBottom: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--gray-700)' }}>{metric.label}</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{metric.value}%</span>
                        </div>
                        <div className="progress-bar-container">
                            <div className="progress-bar-fill" style={{ width: `${metric.value}%`, background: metric.color }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
