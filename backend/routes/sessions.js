const express = require("express");
const router = express.Router();

// In-memory session store
const sessions = [
  {
    id: "SES-2026-03-08",
    drillType: "Fire Evacuation Drill",
    sector: "Sector 4A",
    date: "2026-03-08",
    status: "active",
    traineesCount: 6,
    avgEfficiency: 87.5,
    avgStress: 26.3,
    duration: 0,
    incidents: 2,
    globalScore: 89.4,
    grade: "A+",
    startedAt: new Date().toISOString(),
  },
];

// GET /api/sessions — Get all sessions
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: sessions.length,
    data: sessions,
  });
});

// GET /api/sessions/active — Get current active session
router.get("/active", (req, res) => {
  const active = sessions.find((s) => s.status === "active");
  if (!active) {
    return res
      .status(404)
      .json({ success: false, message: "No active session" });
  }

  // Update duration
  active.duration = Math.floor(
    (Date.now() - new Date(active.startedAt).getTime()) / 1000
  );

  res.json({ success: true, data: active });
});

// POST /api/sessions — Start new session
router.post("/", (req, res) => {
  const { drillType, sector } = req.body;
  const newSession = {
    id: `SES-${Date.now()}`,
    drillType: drillType || "General Drill",
    sector: sector || "Sector 1A",
    date: new Date().toISOString().split("T")[0],
    status: "active",
    traineesCount: 6,
    avgEfficiency: 0,
    avgStress: 0,
    duration: 0,
    incidents: 0,
    globalScore: 0,
    grade: "-",
    startedAt: new Date().toISOString(),
  };

  // End any existing active sessions
  sessions.forEach((s) => {
    if (s.status === "active") s.status = "completed";
  });

  sessions.unshift(newSession);
  res.status(201).json({ success: true, data: newSession });
});

module.exports = router;
