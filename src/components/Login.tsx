import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, User, Activity } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [traineeId, setTraineeId] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (traineeId.trim()) {
      // Save identity for dashboard use
      localStorage.setItem('trx_current_trainee', traineeId.trim());
      // Navigate to main dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', position: 'relative', overflow: 'hidden' }}>
      {/* Background ambient lighting */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '40rem', height: '40rem', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '40rem', height: '40rem', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }} />

      <div className="glass-panel" style={{ zIndex: 10, width: '100%', maxWidth: '420px', padding: '3.5rem 2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '1rem', border: '1px solid var(--accent-primary)', marginBottom: '0.5rem' }}>
             <Activity size={40} color="var(--accent-primary)" />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', textAlign: 'center', margin: 0 }}>TRX-AI SYSTEM</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', margin: 0 }}>Secure access for real-time monitoring</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '0.75rem' }}>
                <button type="button" onClick={() => setIsLogin(true)} style={{ flex: 1, background: 'transparent', border: 'none', color: isLogin ? 'var(--accent-primary)' : 'var(--text-muted)', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}>Sign In</button>
                <div style={{ width: 1, background: 'var(--panel-border)' }} />
                <button type="button" onClick={() => setIsLogin(false)} style={{ flex: 1, background: 'transparent', border: 'none', color: !isLogin ? 'var(--accent-primary)' : 'var(--text-muted)', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}>Register Trainee</button>
            </div>

            <div style={{ position: 'relative' }}>
              <User size={20} color="var(--accent-primary)" style={{ position: 'absolute', top: '50%', left: '1.2rem', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder={isLogin ? "Operator / Trainee ID" : "New Trainee Name or ID"} 
                value={traineeId}
                onChange={e => setTraineeId(e.target.value)}
                required
                style={{ width: '100%', boxSizing: 'border-box', padding: '1rem 1rem 1rem 3.5rem', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--panel-border)', borderRadius: '0.5rem', color: 'white', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s' }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--panel-border)'}
              />
            </div>
            
            <div style={{ position: 'relative' }}>
              <Lock size={20} color="var(--accent-primary)" style={{ position: 'absolute', top: '50%', left: '1.2rem', transform: 'translateY(-50%)' }} />
              <input 
                type="password" 
                placeholder="Access Password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ width: '100%', boxSizing: 'border-box', padding: '1rem 1rem 1rem 3.5rem', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--panel-border)', borderRadius: '0.5rem', color: 'white', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s' }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--panel-border)'}
              />
            </div>
          </div>

          <button type="submit" style={{ width: '100%', padding: '1.2rem', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s ease', boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)' }}
            onMouseOver={(e: any) => e.currentTarget.style.filter = 'brightness(1.1)'}
            onMouseOut={(e: any) => e.currentTarget.style.filter = 'brightness(1)'}
          >
            <Shield size={20} />
            {isLogin ? "Initialize Session" : "Provision Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
