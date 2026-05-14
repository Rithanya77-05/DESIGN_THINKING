import React, { useMemo } from 'react';
import { Line, Radar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    RadialLinearScale,
    Filler
} from 'chart.js';
import { Target, Zap, Heart, TrendingUp } from 'lucide-react';
import type { SessionMetrics } from '../hooks/useSocket';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    RadialLinearScale,
    Title,
    Tooltip,
    Legend,
    Filler
);

interface MetricsDashboardProps {
    liveMetrics?: SessionMetrics | null;
}

const MetricsDashboard: React.FC<MetricsDashboardProps> = ({ liveMetrics }) => {
    const globalScore = liveMetrics?.globalScore ?? 89.4;
    const avgEfficiency = liveMetrics?.avgEfficiency ?? 87.5;
    const avgStress = liveMetrics?.avgStress ?? 26.3;

    const lineData = useMemo(() => ({
        labels: ['-30s', '-25s', '-20s', '-15s', '-10s', '-5s', 'Now'],
        datasets: [
            {
                label: 'Efficiency %',
                data: [78, 82, 85, 80, 84, 88, Math.round(avgEfficiency)],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0
            },
            {
                label: 'Stress Index',
                data: [45, 42, 40, 38, 35, 32, Math.round(avgStress)],
                borderColor: '#ef4444',
                borderDash: [5, 5],
                borderWidth: 2,
                pointRadius: 0
            }
        ]
    }), [avgEfficiency, avgStress]);

    const radarData = useMemo(() => ({
        labels: ['Reaction speed', 'Accuracy', 'Endurance', 'Stability', 'Focus'],
        datasets: [{
            label: 'Current Performance',
            data: [85, 92, 78, 88, 95],
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            borderColor: '#3b82f6',
            pointBackgroundColor: '#3b82f6',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#3b82f6'
        }]
    }), []);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index' as const,
                intersect: false,
                backgroundColor: 'rgba(0,0,0,0.8)',
                borderWidth: 1,
                borderColor: 'rgba(59, 130, 246, 0.3)'
            }
        },
        scales: {
            y: { display: false },
            x: { display: false }
        }
    };

    const radarOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#9ca3af', font: { size: 10 } },
                ticks: { display: false, maxTicksLimit: 5 }
            }
        }
    };

    // Calculate performance change
    const scoreChange = liveMetrics ? ((globalScore - 85) / 85 * 100).toFixed(1) : '4.2';

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', height: '100%' }}>
            {/* DRES Score Card */}
            <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))' }}>
                <p className="section-header">
                    Evaluation Metrics
                    {liveMetrics && <span style={{ marginLeft: '0.5rem', fontSize: '0.6rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-success)', padding: '0.15rem 0.5rem', borderRadius: '1rem' }}>● LIVE</span>}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Global Performance Index</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                            <span style={{ fontSize: '3rem', fontWeight: 900, color: 'white', letterSpacing: '-0.05em', transition: 'all 0.3s ease' }}>{globalScore.toFixed(1)}</span>
                            <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent-success)' }}>+{scoreChange}%</span>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Baseline: 85.0 (Standard Response)</p>
                    </div>
                    <div style={{ width: 100, height: 100, borderRadius: '50%', border: '8px solid rgba(59, 130, 246, 0.1)', borderTopColor: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '1rem', fontWeight: 800 }}>DRES</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <Zap size={18} color="var(--accent-warning)" style={{ marginBottom: '0.4rem' }} />
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reaction</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700 }}>142ms</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Target size={18} color="var(--accent-primary)" style={{ marginBottom: '0.4rem' }} />
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Accuracy</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700 }}>{avgEfficiency.toFixed(1)}%</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <Heart size={18} color="var(--accent-danger)" style={{ marginBottom: '0.4rem' }} />
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Stress</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700, color: avgStress > 35 ? 'var(--accent-warning)' : 'var(--accent-success)' }}>{avgStress < 30 ? 'Normal' : avgStress < 40 ? 'Moderate' : 'High'}</p>
                    </div>
                </div>
            </div>

            {/* Analytics Group */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <p className="section-header">Movement Efficiency</p>
                        <TrendingUp size={16} color="var(--accent-primary)" />
                    </div>
                    <div style={{ height: '120px' }}>
                        <Line data={lineData} options={chartOptions} />
                    </div>
                </div>
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <p className="section-header">Skill Matrix</p>
                    <div style={{ height: '120px' }}>
                        <Radar data={radarData} options={radarOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MetricsDashboard;
