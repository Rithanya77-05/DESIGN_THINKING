import React from 'react';
import { User, Flame, Activity, CheckCircle, AlertTriangle } from 'lucide-react';
import type { LiveTrainee } from '../hooks/useSocket';

interface TraineeListProps {
    liveTrainees?: LiveTrainee[];
}

const TraineeList: React.FC<TraineeListProps> = ({ liveTrainees }) => {
    // Use live data from backend, or fallback to static data
    const trainees = liveTrainees && liveTrainees.length > 0
        ? liveTrainees.slice(0, 4).map(t => ({
            id: t.id,
            name: t.name,
            role: t.role,
            status: t.status,
            pulse: t.pulse,
            efficiency: t.efficiency,
            emotion: t.emotion,
        }))
        : [
            { id: 'TR-0891', name: 'Alex Thompson', role: 'Support Lead', status: 'Optimal' as const, pulse: 74, efficiency: 91, emotion: 'Focused' },
            { id: 'TR-0893', name: 'Sarah Miller', role: 'Emergency Response', status: 'Warning' as const, pulse: 112, efficiency: 78, emotion: 'Anxious' },
            { id: 'TR-0902', name: 'James Wilson', role: 'Communication', status: 'Optimal' as const, pulse: 68, efficiency: 95, emotion: 'Calm' },
            { id: 'TR-0925', name: 'Priya Sharma', role: 'Incident Manager', status: 'Optimal' as const, pulse: 82, efficiency: 88, emotion: 'Focused' },
        ];

    // Find the warning trainee for incident alert
    const warningTrainee = trainees.find(t => t.status === 'Warning');

    return (
        <div className="glass-panel" style={{ padding: '1.25rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="shimmer" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <p className="section-header">
                    Live Trainee Pool
                    {liveTrainees && liveTrainees.length > 0 && (
                        <span style={{ marginLeft: '0.5rem', fontSize: '0.6rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-success)', padding: '0.15rem 0.5rem', borderRadius: '1rem' }}>● LIVE</span>
                    )}
                </p>
                <button style={{ border: 'none', background: 'transparent', color: 'var(--accent-primary)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>View All</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto', flex: 1 }}>
                {trainees.map(t => (
                    <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', border: `1px solid ${t.status === 'Warning' ? 'rgba(245, 158, 11, 0.3)' : 'var(--panel-border)'}`, transition: 'all 0.3s ease', cursor: 'pointer' }}>
                        <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                            <User size={20} color="var(--accent-primary)" />
                            <div style={{ position: 'absolute', bottom: -2, right: -2, width: 12, height: 12, borderRadius: '50%', background: t.status === 'Optimal' ? 'var(--accent-success)' : 'var(--accent-warning)', border: '2px solid var(--bg-color)' }} />
                        </div>

                        <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 700, fontSize: '0.85rem' }}>{t.name}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t.role} // {t.id}</p>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end', color: t.status === 'Optimal' ? 'var(--accent-success)' : 'var(--accent-warning)' }}>
                                {t.status === 'Optimal' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>{typeof t.efficiency === 'number' ? t.efficiency.toFixed(1) : t.efficiency}% Eff.</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                                <Activity size={12} color="var(--accent-danger)" />
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t.pulse} BPM</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {warningTrainee && (
                <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '0.75rem', border: '1px dashed var(--accent-danger)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Flame size={16} color="var(--accent-danger)" />
                        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-danger)' }}>INCIDENT WARNING</p>
                    </div>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Trainee {warningTrainee.id} ({warningTrainee.name}) shows signs of hyperventilation. Stress: {warningTrainee.emotion}. Monitor closely.</p>
                </div>
            )}
        </div>
    );
};

export default TraineeList;
