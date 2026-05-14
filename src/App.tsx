import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LiveAnalysis from './components/LiveAnalysis';
import MetricsDashboard from './components/MetricsDashboard';
import TraineeList from './components/TraineeList';
import Reports from './components/Reports';
import TraineeDetails from './components/TraineeDetails';
import Login from './components/Login';
import { useSocket } from './hooks/useSocket';
import { Settings, AlertTriangle, Activity, Users, ShieldAlert, Cpu, Database, Wifi, WifiOff } from 'lucide-react';

const App: React.FC = () => {
  const { connected, trainees: rawTrainees, metrics, alerts, poseAnalysis, sendPoseData } = useSocket();

  // Inject registered user into the global dashboard state
  const activeSessionId = localStorage.getItem('trx_current_trainee');
  const trainees = [...rawTrainees];
  if (activeSessionId) {
      if (trainees.length > 0) {
          trainees[0] = { ...trainees[0], id: activeSessionId, name: activeSessionId };
      } else {
          trainees.push({ id: activeSessionId, name: activeSessionId, role: "Field Operative", zone: "Sector Alpha", squad: "User Squad", status: "Optimal", efficiency: 100, stress: 20, pulse: 80, emotion: "Focused", pose: "Standing", accuracy: 100, reactionSpeed: 200, timestamp: new Date().toISOString() } as any);
      }
  }

  const DashboardContent = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '1rem', height: 'calc(100vh - 120px)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
        <LiveAnalysis
          sendPoseData={sendPoseData}
          poseAnalysis={poseAnalysis}
          currentTrainee={trainees.length > 0 ? trainees[0] : undefined}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <p className="section-header">Evaluation Summary ({trainees.length > 0 ? trainees[0].id : (activeSessionId || 'TR-0891')})</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem' }}>
              <div style={{ flex: 1, padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--accent-success)', borderRadius: '0.5rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent-success)', fontWeight: 700 }}>STRENGTH</p>
                <p style={{ fontSize: '1rem', fontWeight: 600 }}>{trainees.length > 0 ? trainees[0].pose : 'Fast Movement'}</p>
              </div>
              <div style={{ flex: 1, padding: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--accent-warning)', borderRadius: '0.5rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent-warning)', fontWeight: 700 }}>AREA FOR IMPROVEMENT</p>
                <p style={{ fontSize: '1rem', fontWeight: 600 }}>Task Precision</p>
              </div>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(59, 130, 246, 0.05)' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Automated DRES Generation</p>
              <p style={{ color: 'var(--accent-primary)', fontSize: '0.8rem', fontWeight: 600 }}>Active - Processed: 1,245 CV instances</p>
              <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                {connected ? (
                  <>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-success)', animation: 'pulse 1.5s infinite' }} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent-success)' }}>Backend Connected</span>
                  </>
                ) : (
                  <>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-warning)' }} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent-warning)' }}>Backend Offline — Local Mode</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', height: '100%', paddingRight: '0.5rem', paddingBottom: '2rem' }}>
        <TraineeList liveTrainees={trainees} />
        <MetricsDashboard liveMetrics={metrics} />
      </div>
    </div>
  );

  const TraineesContent = () => (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Users color="var(--accent-primary)" size={32} />
        Live Trainees Directory
        {connected && <span style={{ fontSize: '0.7rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-success)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: 600 }}>● LIVE</span>}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '2rem', flex: 1 }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <p className="section-header" style={{ marginBottom: '1.5rem' }}>Detailed Trainee Grid</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {(trainees.length > 0 ? trainees : [1, 2, 3, 4, 5, 6].map(i => ({ id: `TR-0${890 + i}`, name: `Trainee ${i}`, zone: `Zone ${i}`, status: 'Optimal', efficiency: 85 }))).map((t: any) => (
              <div key={t.id} style={{ padding: '1.5rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.03)', border: `1px solid ${t.status === 'Warning' ? 'var(--accent-warning)' : 'var(--panel-border)'}`, display: 'flex', gap: '1rem', alignItems: 'center', transition: 'all 0.3s ease' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Users size={24} color="var(--accent-primary)" />
                  <div style={{ position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, borderRadius: '50%', background: t.status === 'Optimal' ? 'var(--accent-success)' : 'var(--accent-warning)', border: '2px solid var(--bg-color)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{t.name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: {t.status} // {t.zone}</p>
                  {typeof t.efficiency === 'number' && (
                    <p style={{ fontSize: '0.75rem', color: t.status === 'Optimal' ? 'var(--accent-success)' : 'var(--accent-warning)', fontWeight: 600 }}>{t.efficiency.toFixed(1)}% Efficiency</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <TraineeList liveTrainees={trainees} />
        </div>
      </div>
    </div>
  );

  const AnalyticsContent = () => (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Activity color="var(--accent-primary)" size={32} />
        Deep Analytics
        {connected && <span style={{ fontSize: '0.7rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-success)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: 600 }}>● LIVE DATA</span>}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', height: '100%' }}>
        <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
          <MetricsDashboard liveMetrics={metrics} />
        </div>
      </div>
    </div>
  );

  const AlertsContent = () => (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <ShieldAlert color="var(--accent-danger)" size={32} />
        Critical Incidents & Alerts
        {alerts.length > 0 && (
          <span style={{ fontSize: '0.8rem', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--accent-danger)', padding: '0.2rem 0.8rem', borderRadius: '1rem', fontWeight: 700 }}>{alerts.length} new</span>
        )}
      </h2>
      <div className="glass-panel" style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {alerts.length > 0 && alerts.map((alert) => (
            <div key={alert.id} style={{
              padding: '1.5rem', borderRadius: '1rem',
              border: `1px solid ${alert.type === 'critical' ? 'var(--accent-danger)' : alert.type === 'warning' ? 'var(--accent-warning)' : 'var(--accent-primary)'}`,
              background: alert.type === 'critical' ? 'rgba(239, 68, 68, 0.1)' : alert.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
              display: 'flex', alignItems: 'flex-start', gap: '1rem',
              animation: 'fadeIn 0.3s ease'
            }}>
              <AlertTriangle color={alert.type === 'critical' ? 'var(--accent-danger)' : alert.type === 'warning' ? 'var(--accent-warning)' : 'var(--accent-primary)'} size={24} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: alert.type === 'critical' ? 'var(--accent-danger)' : alert.type === 'warning' ? 'var(--accent-warning)' : 'var(--accent-primary)' }}>{alert.title}</h3>
                  <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.1)', padding: '0.15rem 0.5rem', borderRadius: '0.25rem', textTransform: 'uppercase', fontWeight: 700 }}>{alert.type}</span>
                </div>
                <p style={{ color: 'var(--text-main)' }}>{alert.message}</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(alert.timestamp).toLocaleTimeString()}</p>
              </div>
            </div>
          ))}

          <div style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--accent-danger)', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <AlertTriangle color="var(--accent-danger)" size={24} style={{ flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-danger)', marginBottom: '0.5rem' }}>Hyperventilation Detected</h3>
              <p style={{ color: 'var(--text-main)' }}>Trainee TR-0893 is showing signs of critical stress level in Sector 4A. Immediate intervention recommended.</p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>2 minutes ago</p>
            </div>
          </div>
          <div style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--accent-warning)', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <AlertTriangle color="var(--accent-warning)" size={24} style={{ flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-warning)', marginBottom: '0.5rem' }}>Equipment Malfunction Simulation</h3>
              <p style={{ color: 'var(--text-main)' }}>Simulation constraints successfully breached per training scenario parameters. Group adaptation rate is slightly below average.</p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>15 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsContent = () => (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Settings color="var(--accent-primary)" size={32} />
        System Configuration
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem', flex: 1 }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Cpu size={20} color="var(--accent-primary)" /> Execution Parameters
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', cursor: 'pointer' }}>
              <span style={{ fontWeight: 600 }}>Real-time Data Processing</span>
              <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', cursor: 'pointer' }}>
              <span style={{ fontWeight: 600 }}>Auto-Alert Generation</span>
              <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', cursor: 'pointer' }}>
              <span style={{ fontWeight: 600 }}>Strict Environmental Controls</span>
              <input type="checkbox" style={{ width: 20, height: 20 }} />
            </label>
          </div>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Database size={20} color="var(--accent-primary)" /> System Status
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Backend Server</span>
              <span style={{ color: connected ? 'var(--accent-success)' : 'var(--accent-danger)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                {connected ? <><Wifi size={14} /> Connected</> : <><WifiOff size={14} /> Offline</>}
              </span>
            </div>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Database Connection</span>
              <span style={{ color: 'var(--accent-success)', fontWeight: 700 }}>Stable</span>
            </div>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>AI Inference Engine</span>
              <span style={{ color: 'var(--accent-success)', fontWeight: 700 }}>Online (v4.2.1)</span>
            </div>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Socket.IO</span>
              <span style={{ color: connected ? 'var(--accent-success)' : 'var(--accent-danger)', fontWeight: 700 }}>{connected ? 'Active' : 'Disconnected'}</span>
            </div>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Active Compute Nodes</span>
              <span style={{ fontWeight: 700 }}>24 / 32</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const MainLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="dashboard-container">
      <Sidebar />
      <Header activeTrainees={metrics?.activeTrainees ?? (trainees.length || 4)} systemStatus={connected ? 'Connected' : 'Operational'} />
      <div style={{ overflowY: 'auto', gridColumn: '2 / span 1', height: '100%' }}>
        {children}
      </div>
    </div>
  );

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const currentTrainee = localStorage.getItem('trx_current_trainee');
    if (!currentTrainee) {
      return <Navigate to="/login" replace />;
    }
    return <MainLayout>{children}</MainLayout>;
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><DashboardContent /></ProtectedRoute>} />
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
      <Route path="/trainees" element={<ProtectedRoute><TraineesContent /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><AnalyticsContent /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Reports liveMetrics={metrics} liveTrainees={trainees} /></ProtectedRoute>} />
      <Route path="/details/:id" element={<ProtectedRoute><TraineeDetails liveTrainees={trainees} /></ProtectedRoute>} />
      <Route path="/alerts" element={<ProtectedRoute><AlertsContent /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsContent /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
