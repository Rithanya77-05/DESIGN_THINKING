import React from 'react';
import { Activity, LayoutDashboard, FileBarChart, Settings, Users, AlertTriangle } from 'lucide-react';

import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { id: '/', label: 'Monitor Dashboard', icon: LayoutDashboard },
        { id: '/trainees', label: 'Live Trainees', icon: Users },
        { id: '/analytics', label: 'Deep Analytics', icon: Activity },
        { id: '/reports', label: 'Evaluation Reports', icon: FileBarChart },
        { id: '/alerts', label: 'Critical Incident', icon: AlertTriangle },
        { id: '/settings', label: 'System Config', icon: Settings },
    ];

    return (
        <div className="glass-panel" style={{ height: 'calc(100vh - 2rem)', display: 'flex', flexDirection: 'column', padding: '1.25rem' }}>
            <div className="shimmer" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem', padding: '0.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'var(--accent-primary)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Activity size={24} color="white" />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    TRX-AI
                </h2>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.id || (item.id === '/' && location.pathname === '/dashboard');
                    return (
                        <button
                            key={item.id}
                            onClick={() => navigate(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '0.85rem 1rem',
                                borderRadius: '0.75rem',
                                border: 'none',
                                background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                                color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                width: '100%',
                                fontWeight: isActive ? 600 : 400,
                                textAlign: 'left'
                            }}
                        >
                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                            <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                            {isActive && (
                                <div style={{ width: 4, height: 16, background: 'var(--accent-primary)', borderRadius: 2, marginLeft: 'auto' }} />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="glass-panel" style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.1)' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-success)' }} />
                    System: Optimal
                </p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    Session: FireDrill_2024_03
                </p>
            </div>
        </div>
    );
};

export default Sidebar;
