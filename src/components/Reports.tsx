import React, { useRef, useState } from 'react';
import { Download, FileText, CheckCircle2, ChevronRight, Share2, Info, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ReportsProps {
  liveMetrics: any;
  liveTrainees: any[];
}

const Reports: React.FC<ReportsProps> = ({ liveMetrics, liveTrainees }) => {
  const navigate = useNavigate();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    try {
      setIsExporting(true);
      
      const canvas = await html2canvas(reportRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#0f172a', // Background color for the PDF to match the theme
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Performance_Report.pdf');
    } catch (error) {
      console.error('Failed to generate PDF', error);
    } finally {
      setIsExporting(false);
    }
  };

  const traineesToDisplay = liveTrainees.length > 0 ? liveTrainees.slice(0, 3) : [1, 2, 3].map(i => ({ 
    id: `TR-089${i}`, 
    name: `Trainee ${i}`, 
    efficiency: 80 + i, 
    accuracy: 76 + i, 
    reactionSpeed: 85 + i, 
    status: 'Optimal' 
  }));

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Non-printable header actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', width: '100%' }}>
            <button style={{ background: 'transparent', border: '1px solid var(--panel-border)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <Share2 size={18} /> Share Results
            </button>
            <button 
                onClick={handleExportPDF}
                disabled={isExporting}
                style={{ background: 'var(--accent-primary)', border: 'none', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, cursor: isExporting ? 'wait' : 'pointer', opacity: isExporting ? 0.7 : 1 }}
            >
                  <Download size={18} /> {isExporting ? 'Generating PDF...' : 'Export PDF Report'}
            </button>
      </div>

      {/* The actual area to capture for the report */}
      <div ref={reportRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', background: 'var(--bg-color)', padding: '1rem', borderRadius: '1rem' }}>
            {/* Session Summary Card */}
            <div className="glass-panel" style={{ gridColumn: 'span 3', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(to right, rgba(59, 130, 246, 0.1), transparent)' }}>
              <div>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Post-Drill Performance Report</h2>
                <p style={{ color: 'var(--text-muted)' }}>Incident: {liveMetrics?.drillType || 'Fire Evacuation Drill'} // {liveMetrics?.sector || 'Sector 4A'} // March 08, 2026</p>
              </div>
            </div>

            {/* Trainee Evolution Cards */}
            {traineesToDisplay.map((t: any) => (
              <div key={t.id} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileText size={20} color="var(--accent-primary)" />
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '1rem' }}>{t.name} ({t.id})</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Response Level: Grade A</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.25rem', fontWeight: 800 }}>{typeof t.efficiency === 'number' ? t.efficiency.toFixed(1) : t.efficiency}%</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--accent-success)' }}>Above Avg</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Reaction Speed</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{t.reactionSpeed ? `${Math.min(t.reactionSpeed / 2, 99).toFixed(0)}%` : '88%'}</span>
                    </div>
                    <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                      <div style={{ width: `${t.reactionSpeed ? Math.min(t.reactionSpeed / 2, 99) : 88}%`, height: '100%', background: 'var(--accent-primary)', borderRadius: 2, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Task Movement accuracy</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{typeof t.accuracy === 'number' ? t.accuracy.toFixed(0) : 76}%</span>
                    </div>
                    <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                      <div style={{ width: `${typeof t.accuracy === 'number' ? t.accuracy : 76}%`, height: '100%', background: 'var(--accent-warning)', borderRadius: 2, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => navigate(`/details/${t.id}`)}
                  data-html2canvas-ignore="true" // Ignore button in PDF export
                  style={{ width: '100%', marginTop: '1.25rem', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--panel-border)', background: 'transparent', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }}
                >
                  View Detailed Analysis <ChevronRight size={14} />
                </button>
              </div>
            ))}

            {/* Recommendations */}
            <div className="glass-panel" style={{ gridColumn: 'span 2', padding: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <Info size={18} color="var(--accent-primary)" />
                Strategic Improvement Insights
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <CheckCircle2 color="var(--accent-success)" size={20} style={{ flexShrink: 0 }} />
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                    Current group reaction time (Avg {liveMetrics ? `${liveMetrics.avgEfficiency.toFixed(0)}%` : '12s'}) is **8% faster** than previous quarter benchmarks.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <AlertCircle color="var(--accent-warning)" size={20} style={{ flexShrink: 0 }} />
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>Emotional stability dropped during "Level 3 Smoke Simulation". Recommend additional stress-inoculation training.</p>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <h4 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>A+</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Squad-Wide Performance Index</p>
              <div style={{ width: '100%', display: 'flex', gap: '4px', height: 20 }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => <div key={i} style={{ flex: 1, background: i <= 8 ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)', borderRadius: 2 }} />)}
              </div>
            </div>
      </div>
    </div>
  );
};

export default Reports;
