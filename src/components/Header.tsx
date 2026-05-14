import React from 'react';
import { Search, Bell, Shield, Zap } from 'lucide-react';

interface HeaderProps {
    systemStatus: string;
    activeTrainees: number;
}

const Header: React.FC<HeaderProps> = ({ systemStatus, activeTrainees }) => {
    return (
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem', marginBottom: '1rem', height: '80px', gridColumn: '2 / span 1' }}>
            <div className="shimmer" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.04em', background: 'linear-gradient(to right, #fff, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Real-Time Monitoring
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '0.4rem 1rem', borderRadius: '2rem' }}>
                    <Shield size={16} color="var(--accent-primary)" />
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 600 }}>{systemStatus}: Evaluation Mode</span>
                </div>
            </div>

            <div style={{ flex: 1, margin: '0 3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.05)', padding: '0.6rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--panel-border)' }}>
                    <Search size={18} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search trainee ID or squad..."
                        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '0.9rem', width: '100%', outline: 'none' }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Trainees Live</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-success)' }}>{activeTrainees} Persons</span>
                </div>

                <div style={{ width: 1, height: 24, background: 'var(--panel-border)' }} />

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--panel-border)', borderRadius: '0.5rem', padding: '0.5rem', cursor: 'pointer', color: 'white' }}>
                        <Bell size={20} />
                    </button>
                    <button style={{ background: 'rgba(59, 130, 246, 0.2)', border: '1px solid var(--accent-primary)', color: 'white', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, padding: '0.6rem 1.25rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={16} fill="white" />
                        Live Analytics
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Header;
