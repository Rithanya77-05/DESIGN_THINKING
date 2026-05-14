import React, { useRef, useEffect, useState } from 'react';
import { Maximize2, User, Activity, AlertCircle } from 'lucide-react';
import * as poseDetection from '@tensorflow-models/pose-detection';
import '@tensorflow/tfjs-backend-webgl';
import type { LiveTrainee, PoseAnalysis } from '../hooks/useSocket';

interface DetectionData {
    traineeId: string;
    pose: string;
    emotion: string;
    stress: number;
    accuracy: number;
}

interface LiveAnalysisProps {
    sendPoseData?: (data: { traineeId?: string; pose?: string; confidence?: number }) => void;
    poseAnalysis?: PoseAnalysis | null;
    currentTrainee?: LiveTrainee;
}

const LiveAnalysis: React.FC<LiveAnalysisProps> = ({ sendPoseData, poseAnalysis, currentTrainee }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [detector, setDetector] = useState<poseDetection.PoseDetector | null>(null);
    const [detectionData, setDetectionData] = useState<DetectionData>({
        traineeId: localStorage.getItem('trx_current_trainee') || "TR-0891",
        pose: "Moving Swiftly",
        emotion: "High Focus (92%)",
        stress: 24,
        accuracy: 96.5,
    });

    // Update detection data from live backend data
    useEffect(() => {
        const loggedInId = localStorage.getItem('trx_current_trainee');
        if (currentTrainee) {
            setDetectionData(prev => ({
                ...prev,
                traineeId: loggedInId || currentTrainee.id, // Prioritize logged in user!
                pose: currentTrainee.pose || prev.pose,
                emotion: `${currentTrainee.emotion} (${currentTrainee.accuracy?.toFixed(0)}%)`,
                stress: currentTrainee.stress ?? prev.stress,
                accuracy: currentTrainee.accuracy ?? prev.accuracy,
            }));
        } else if (loggedInId && detectionData.traineeId !== loggedInId) {
            setDetectionData(prev => ({ ...prev, traineeId: loggedInId }));
        }
    }, [currentTrainee]);

    useEffect(() => {
        const initDetector = async () => {
            try {
                const model = poseDetection.SupportedModels.MoveNet;
                // Use LIGHTNING to prevent heavy UI block on laptops/webGL bindings
                const detectorConfig = {
                    modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING
                };
                const newDetector = await poseDetection.createDetector(model, detectorConfig);
                setDetector(newDetector);
            } catch (err) {
                console.error("AI Initialization Error:", err);
            }
        };

        const setupCamera = async () => {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({
                        video: { width: 1280, height: 720 },
                    });
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.onloadedmetadata = () => {
                            if (videoRef.current && canvasRef.current) {
                                videoRef.current.play();
                                canvasRef.current.width = videoRef.current.videoWidth;
                                canvasRef.current.height = videoRef.current.videoHeight;
                            }
                        };
                    }
                } catch (err) {
                    console.error("Failed to setup camera:", err);
                }
            }
        };

        initDetector();
        setupCamera();
    }, []);

    // Prevent dependency loop tearing down the requestAnimationFrame by using a ref mirror
    const stateRef = useRef({ detectionData, sendPoseData, currentTrainee });
    useEffect(() => {
        stateRef.current = { detectionData, sendPoseData, currentTrainee };
    }, [detectionData, sendPoseData, currentTrainee]);

    useEffect(() => {
        let active = true;
        
        let isDetecting = false;
        
        const runDetection = () => {
            if (!active) return;
            
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const { detectionData: currentData, sendPoseData: sendData, currentTrainee: activeTrainee } = stateRef.current;
            
            if (video && canvas && video.readyState >= 3) {
                if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                }
            }

            if (detector && video && canvas && video.readyState >= 3) {
                if (!isDetecting) {
                    isDetecting = true;
                    // Run inference in background 
                    detector.estimatePoses(video).then(poses => {
                        if (!active) return;
                        
                        // Only draw skeleton dynamically when new frames arrive
                        drawResults(poses, currentData.traineeId);

                        if (poses.length > 0 && sendData) {
                            const avgConfidence = poses[0].keypoints.reduce((sum, kp) => sum + (kp.score || 0), 0) / poses[0].keypoints.length;
                            sendData({
                                traineeId: currentData.traineeId,
                                pose: currentData.pose,
                                confidence: avgConfidence,
                            });
                        }
                    }).catch(error => {
                        console.error('Detection error:', error);
                    }).finally(() => {
                        isDetecting = false;
                    });
                }
            }

            // Continuous mock data stream (runs independent of camera/AI)
            if (active && (!activeTrainee || !detector)) {
                setDetectionData(prev => ({
                    ...prev,
                    stress: Math.max(10, Math.min(48, prev.stress + (Math.random() * 8 - 4))),
                    accuracy: Math.max(75, Math.min(99.9, prev.accuracy + (Math.random() * 4 - 2)))
                }));
            }
            
            // Power Throttle AI loop to ~2 FPS (500ms) to ensure smooth unhindered UI navigation 
            setTimeout(runDetection, 500);
        };

        const drawResults = (poses: poseDetection.Pose[], traineeId: string) => {
            const ctx = canvasRef.current?.getContext('2d');
            if (!ctx || !canvasRef.current || !videoRef.current) return;

            // Clear the skeleton layer right before drawing the new frame to prevent flicker
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

            if (poses.length > 0) {
                const pose = poses[0];
                // Draw skeleton
                ctx.strokeStyle = 'cyan';
                ctx.lineWidth = 2;

                pose.keypoints.forEach(kp => {
                    if (kp.score && kp.score > 0.5) {
                        ctx.beginPath();
                        ctx.arc(kp.x, kp.y, 4, 0, 2 * Math.PI); // Simplified math
                        ctx.fillStyle = 'cyan';
                        ctx.fill();

                        // Neon effect
                        ctx.shadowColor = 'cyan';
                        ctx.shadowBlur = 10;
                    }
                });

                // Simulating "Area of Interest" and "Detection Box"
                const validPoints = pose.keypoints.filter(k => k.score && k.score > 0.5);
                if (validPoints.length > 0) {
                    const maxX = Math.max(...validPoints.map(k => k.x));
                    const minX = Math.min(...validPoints.map(k => k.x));
                    const maxY = Math.max(...validPoints.map(k => k.y));
                    const minY = Math.min(...validPoints.map(k => k.y));

                    ctx.strokeStyle = 'rgba(59, 130, 246, 0.8)';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(minX - 20, minY - 20, (maxX - minX) + 40, (maxY - minY) + 40);

                    // Label
                    ctx.fillStyle = 'rgba(59, 130, 246, 0.8)';
                    ctx.fillRect(minX - 20, minY - 50, 120, 30);
                    ctx.fillStyle = 'white';
                    ctx.font = 'bold 12px Inter';
                    ctx.fillText(`TRAINEE: ${traineeId}`, minX - 10, minY - 30);
                }
            }
        };

        runDetection();
        return () => { active = false; };
    }, [detector]);

    return (
        <div className="glass-panel" style={{ height: '600px', flex: 2, overflow: 'hidden', position: 'relative' }}>
            <div className="shimmer" />

            {/* Overlay Status Bar */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '1rem', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(239, 68, 68, 0.2)', padding: '0.2rem 0.6rem', borderRadius: '0.25rem', border: '1px solid var(--accent-danger)' }}>
                        <div style={{ width: 6, height: 6, backgroundColor: 'var(--accent-danger)', borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-danger)' }}>REC // STREAM-01</span>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Trainee {currentTrainee?.zone || 'Sector 4A'} - Movement Detection Active</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {poseAnalysis && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--accent-success)', padding: '0.2rem 0.6rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '0.25rem' }}>
                            AI Score: {poseAnalysis.movementScore}%
                        </span>
                    )}
                    <button style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none', padding: '0.4rem', borderRadius: '0.25rem', color: 'white', cursor: 'pointer' }}>
                        <Maximize2 size={16} />
                    </button>
                </div>
            </div>

            {/* Video Feed */}
            <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000', overflow: 'hidden' }}>
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <canvas
                    ref={canvasRef}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 5, pointerEvents: 'none' }}
                />

                {/* HUD Elements */}
                {!detector && (
                    <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <Activity className="animate-pulse" size={48} color="var(--accent-primary)" />
                        <span style={{ fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Initializing AI CV Engine...</span>
                    </div>
                )}
            </div>

            {/* Real-time Side Overlay */}
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', zIndex: 10, display: 'flex', gap: '1rem' }}>
                <div className="glass-panel" style={{ flex: 1, padding: '1rem', background: 'rgba(0,0,0,0.6)', borderLeft: '4px solid var(--accent-primary)' }}>
                    <p className="section-header">Trainee Identity</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={20} color="white" />
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{detectionData.traineeId}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{currentTrainee?.squad || 'Squad Delta-9'}</p>
                        </div>
                    </div>
                </div>

                <div className="glass-panel" style={{ flex: 1.5, padding: '1rem', background: 'rgba(0,0,0,0.6)', borderLeft: '4px solid var(--accent-success)' }}>
                    <p className="section-header">Pose & Task Behavior</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{detectionData.pose}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--accent-success)' }}>Action Efficiency: {detectionData.accuracy.toFixed(1)}%</p>
                        </div>
                        <Activity size={24} color="var(--accent-success)" />
                    </div>
                </div>

                <div className="glass-panel" style={{ flex: 1.5, padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--accent-danger)' }}>
                    <p className="section-header">Emotional Response</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Emotion: {detectionData.emotion}</p>
                            <p style={{ fontSize: '0.7rem', color: detectionData.stress > 35 ? 'var(--accent-warning)' : 'var(--accent-danger)' }}>Stress Level: {detectionData.stress.toFixed(1)}% ({detectionData.stress < 30 ? 'Nominal' : detectionData.stress < 40 ? 'Elevated' : 'Critical'})</p>
                        </div>
                        <AlertCircle size={24} color="var(--accent-danger)" />
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pulse {
          animation: pulse 2s infinite ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default LiveAnalysis;
