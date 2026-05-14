/**
 * Real-time Socket.IO event handlers
 * Handles live trainee data streaming, alerts, and drill session updates
 */

// Trainee data pool — simulates real sensor data
const trainees = [
  {
    id: "TR-0891",
    name: "Alex Thompson",
    role: "Support Lead",
    zone: "Sector 4A",
    squad: "Delta-9",
  },
  {
    id: "TR-0893",
    name: "Sarah Miller",
    role: "Emergency Response",
    zone: "Sector 2B",
    squad: "Delta-9",
  },
  {
    id: "TR-0902",
    name: "James Wilson",
    role: "Communication",
    zone: "Sector 1C",
    squad: "Delta-9",
  },
  {
    id: "TR-0925",
    name: "Priya Sharma",
    role: "Incident Manager",
    zone: "Sector 3D",
    squad: "Delta-9",
  },
  {
    id: "TR-0931",
    name: "David Chen",
    role: "Field Medic",
    zone: "Sector 5E",
    squad: "Echo-3",
  },
  {
    id: "TR-0944",
    name: "Maria Garcia",
    role: "Hazard Specialist",
    zone: "Sector 6F",
    squad: "Echo-3",
  },
];

// Simulates realistic biometric fluctuations
function generateTraineeData(trainee) {
  const baseEfficiency = 75 + Math.random() * 25;
  const stress = 15 + Math.random() * 35;
  const pulse = 60 + Math.floor(Math.random() * 60);
  const isStressed = stress > 40;

  const emotions = ["Focused", "Calm", "Alert", "Anxious"];
  const emotion = isStressed
    ? "Anxious"
    : emotions[Math.floor(Math.random() * 3)];

  const poses = [
    "Moving Swiftly",
    "Standing Alert",
    "Crouching",
    "Running",
    "Kneeling",
    "Carrying Equipment",
  ];
  const pose = poses[Math.floor(Math.random() * poses.length)];

  return {
    ...trainee,
    efficiency: Math.round(baseEfficiency * 10) / 10,
    stress: Math.round(stress * 10) / 10,
    pulse,
    emotion,
    pose,
    accuracy: Math.round((85 + Math.random() * 15) * 10) / 10,
    reactionSpeed: Math.round(100 + Math.random() * 100),
    status: isStressed ? "Warning" : "Optimal",
    timestamp: new Date().toISOString(),
  };
}

// Generate alert events
function generateAlert() {
  const alertTypes = [
    {
      type: "critical",
      title: "Hyperventilation Detected",
      message:
        "Trainee TR-0893 showing signs of critical stress. Immediate intervention recommended.",
      traineeId: "TR-0893",
    },
    {
      type: "warning",
      title: "Equipment Malfunction Simulation",
      message:
        "Simulation constraints breached per training scenario. Group adaptation rate slightly below average.",
      traineeId: null,
    },
    {
      type: "warning",
      title: "Fatigue Detected",
      message:
        "Trainee TR-0931 reaction speed dropping below threshold. Rest period recommended.",
      traineeId: "TR-0931",
    },
    {
      type: "info",
      title: "Zone Transition",
      message:
        "Trainee TR-0891 has entered Sector 5E. Movement pattern nominal.",
      traineeId: "TR-0891",
    },
    {
      type: "critical",
      title: "Heart Rate Spike",
      message:
        "Trainee TR-0925 BPM exceeds 140. Monitor cardiovascular response.",
      traineeId: "TR-0925",
    },
    {
      type: "info",
      title: "Task Completed",
      message:
        "Trainee TR-0902 completed evacuation route Alpha in 48 seconds (under target).",
      traineeId: "TR-0902",
    },
  ];

  const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
  return {
    ...alert,
    id: `ALT-${Date.now()}`,
    timestamp: new Date().toISOString(),
  };
}

// Session metrics over time
function generateSessionMetrics() {
  return {
    totalTrainees: trainees.length,
    activeTrainees: Math.floor(3 + Math.random() * 4),
    avgEfficiency: Math.round((78 + Math.random() * 15) * 10) / 10,
    avgStress: Math.round((20 + Math.random() * 20) * 10) / 10,
    incidentsThisSession: Math.floor(Math.random() * 5),
    sessionDuration: Math.floor(process.uptime()),
    drillType: "Fire Evacuation Drill",
    sector: "Sector 4A",
    globalScore: Math.round((82 + Math.random() * 15) * 10) / 10,
    timestamp: new Date().toISOString(),
  };
}

function setupSockets(io) {
  io.on("connection", (socket) => {
    console.log(`✅ Client connected: ${socket.id}`);

    // Send initial full trainee list
    const initialData = trainees.map(generateTraineeData);
    socket.emit("initialTrainees", initialData);

    // --- LIVE TRAINEE DATA (every 2 seconds) ---
    const traineeInterval = setInterval(() => {
      const liveData = trainees.map(generateTraineeData);
      socket.emit("traineeData", liveData);
    }, 2000);

    // --- SESSION METRICS (every 3 seconds) ---
    const metricsInterval = setInterval(() => {
      socket.emit("sessionMetrics", generateSessionMetrics());
    }, 3000);

    // --- RANDOM ALERTS (every 8-15 seconds) ---
    const alertInterval = setInterval(() => {
      if (Math.random() > 0.5) {
        socket.emit("alert", generateAlert());
      }
    }, 8000);

    // --- POSE ANALYSIS from frontend ---
    socket.on("poseData", (data) => {
      // Process pose data from frontend AI
      const analysis = {
        traineeId: data.traineeId || "TR-0891",
        pose: data.pose || "Standing",
        confidence: data.confidence || 0,
        movementScore: Math.round((80 + Math.random() * 20) * 10) / 10,
        recommendation:
          data.confidence > 0.7
            ? "Movement pattern nominal"
            : "Low confidence — adjust camera angle",
        timestamp: new Date().toISOString(),
      };
      socket.emit("poseAnalysis", analysis);
    });

    // --- CLEANUP on disconnect ---
    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
      clearInterval(traineeInterval);
      clearInterval(metricsInterval);
      clearInterval(alertInterval);
    });
  });
}

module.exports = setupSockets;
