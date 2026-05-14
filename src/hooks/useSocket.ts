import { useEffect, useState, useCallback, useRef } from "react";
import { io, Socket } from "socket.io-client";

const BACKEND_URL = "http://localhost:5000";

export interface LiveTrainee {
  id: string;
  name: string;
  role: string;
  zone: string;
  squad: string;
  efficiency: number;
  stress: number;
  pulse: number;
  emotion: string;
  pose: string;
  accuracy: number;
  reactionSpeed: number;
  status: "Optimal" | "Warning";
  timestamp: string;
}

export interface SessionMetrics {
  totalTrainees: number;
  activeTrainees: number;
  avgEfficiency: number;
  avgStress: number;
  incidentsThisSession: number;
  sessionDuration: number;
  drillType: string;
  sector: string;
  globalScore: number;
  timestamp: string;
}

export interface LiveAlert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  message: string;
  traineeId: string | null;
  timestamp: string;
}

export interface PoseAnalysis {
  traineeId: string;
  pose: string;
  confidence: number;
  movementScore: number;
  recommendation: string;
  timestamp: string;
}

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [trainees, setTrainees] = useState<LiveTrainee[]>([]);
  const [metrics, setMetrics] = useState<SessionMetrics | null>(null);
  const [alerts, setAlerts] = useState<LiveAlert[]>([]);
  const [poseAnalysis, setPoseAnalysis] = useState<PoseAnalysis | null>(null);

  useEffect(() => {
    const socket = io(BACKEND_URL);
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("🔌 Connected to TRX-AI Backend");
      setConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ Disconnected from backend");
      setConnected(false);
    });

    // Initial full trainee list
    socket.on("initialTrainees", (data: LiveTrainee[]) => {
      setTrainees(data);
    });

    // Live trainee updates (every 2s)
    socket.on("traineeData", (data: LiveTrainee[]) => {
      setTrainees(data);
    });

    // Session metrics (every 3s)
    socket.on("sessionMetrics", (data: SessionMetrics) => {
      setMetrics(data);
    });

    // Real-time alerts
    socket.on("alert", (data: LiveAlert) => {
      setAlerts((prev) => [data, ...prev].slice(0, 20)); // keep last 20
    });

    // Pose analysis response
    socket.on("poseAnalysis", (data: PoseAnalysis) => {
      setPoseAnalysis(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Send pose data to backend for analysis
  const sendPoseData = useCallback(
    (data: { traineeId?: string; pose?: string; confidence?: number }) => {
      if (socketRef.current?.connected) {
        socketRef.current.emit("poseData", data);
      }
    },
    []
  );

  return {
    connected,
    trainees,
    metrics,
    alerts,
    poseAnalysis,
    sendPoseData,
  };
}
