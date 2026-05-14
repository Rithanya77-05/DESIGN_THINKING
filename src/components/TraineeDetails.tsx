import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Heart, Zap, Shield, Target, User } from 'lucide-react';
import { Radar } from 'react-chartjs-2';
import { motion } from 'framer-motion';

interface TraineeDetailsProps {
    liveTrainees: any[];
}

const TraineeDetails: React.FC<TraineeDetailsProps> = ({ liveTrainees }) => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // Find the trainee or show dummy data
    const trainee = liveTrainees.find(t => t.id === id) || {
        id,
        name: 'Trainee (Not Found in Live)',
        role: 'Unknown Role',
        efficiency: 0,
        reactionSpeed: 80,
        accuracy: 75,
        stress: 30,
        pulse: 75,
        emotion: 'Calm',
        squad: 'Unknown Squad',
        zone: 'Sector 0'
    };

    const radarData = {
        labels: ['Reaction speed', 'Accuracy', 'Endurance', 'Stability', 'Focus'],
        datasets: [{
            label: 'Individual Performance',
            data: [
                Math.min((trainee.reactionSpeed ?? 80) / 2, 99),
                trainee.accuracy ?? 75,
                82, // Placeholder
                100 - (trainee.stress ?? 30), // Reverse stress for stability
                Math.min(typeof trainee.efficiency === 'number' ? trainee.efficiency + 10 : 80, 100)
            ],
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            borderColor: '#3b82f6',
            pointBackgroundColor: '#3b82f6',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#3b82f6'
        }]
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
                ticks: { display: false, maxTicksLimit: 5 },
                suggestedMin: 0,
                suggestedMax: 100
            }
        }
    };

    // Transition animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
    };

    return (
        <motion.div 
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }}
        >
            {/* Header / Back button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button 
                    onClick={() => navigate(-1)}
                    style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--panel-border)', padding: '0.5rem', borderRadius: '0.5rem', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white' }}>Detailed Analysis</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: '2rem' }}>
                {/* Trainee Profile Summary */}
                <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', borderTop: '4px solid var(--accent-primary)' }}>
                    <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-primary)' }}>
                        <User size={48} color="var(--accent-primary)" />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{trainee.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{trainee.id} // {trainee.role}</p>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.8rem', borderRadius: '1rem', border: '1px solid var(--panel-border)' }}>
                             <Shield size={14} color="var(--accent-primary)" />
                             <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{trainee.squad} | {trainee.zone}</span>
                        </div>
                    </div>

                    <div style={{ width: '100%', height: 1, background: 'var(--panel-border)', margin: '0.5rem 0' }} />

                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Activity size={16} color="var(--accent-success)" /> Efficiency Rate
                            </span>
                            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>{typeof trainee.efficiency === 'number' ? trainee.efficiency.toFixed(1) : trainee.efficiency}%</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Heart size={16} color="var(--accent-danger)" /> Live Pulse
                            </span>
                            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>{trainee.pulse} BPM</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Zap size={16} color="var(--accent-warning)" /> Current Emotion
                            </span>
                            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: (trainee.emotion === 'Anxious' || trainee.stress > 40) ? 'var(--accent-warning)' : 'var(--text-main)' }}>
                                {trainee.emotion}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Performance Analytics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Target size={20} color="var(--accent-primary)" /> Competency Matrix
                        </h3>
                        <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                            <Radar data={radarData} options={radarOptions} />
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                         <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Reaction Assessment</p>
                            <p style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-success)' }}>{trainee.reactionSpeed ? `${Math.min(trainee.reactionSpeed / 2, 99).toFixed(0)}%` : '88%'}</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Optimal reaction time maintained during drill simulations. Consistently meets required thresholds.</p>
                         </div>
                         <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Task Precision</p>
                            <p style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-warning)' }}>{trainee.accuracy ?? 76}%</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Slight dip in task precision observed during elevated stress intervals. Recommend targeted practice.</p>
                         </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TraineeDetails;
