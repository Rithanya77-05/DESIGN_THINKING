const express = require("express");
const router = express.Router();

// In-memory alerts store
const alerts = [
  {
    id: "ALT-001",
    type: "critical",
    title: "Hyperventilation Detected",
    message:
      "Trainee TR-0893 is showing signs of critical stress level in Sector 4A. Immediate intervention recommended.",
    traineeId: "TR-0893",
    timestamp: new Date().toISOString(),
    resolved: false,
  },
  {
    id: "ALT-002",
    type: "warning",
    title: "Equipment Malfunction Simulation",
    message:
      "Simulation constraints successfully breached per training scenario parameters. Group adaptation rate is slightly below average.",
    traineeId: null,
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    resolved: false,
  },
  {
    id: "ALT-003",
    type: "info",
    title: "Drill Phase 2 Initiated",
    message: "Smoke simulation activated in Sector 4A. All trainees notified.",
    traineeId: null,
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    resolved: true,
  },
];

// GET /api/alerts — Get all alerts
router.get("/", (req, res) => {
  const { type, resolved } = req.query;
  let filtered = [...alerts];

  if (type) filtered = filtered.filter((a) => a.type === type);
  if (resolved !== undefined)
    filtered = filtered.filter((a) => a.resolved === (resolved === "true"));

  res.json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
});

// POST /api/alerts — Create new alert
router.post("/", (req, res) => {
  const { type, title, message, traineeId } = req.body;
  const newAlert = {
    id: `ALT-${Date.now()}`,
    type: type || "info",
    title,
    message,
    traineeId: traineeId || null,
    timestamp: new Date().toISOString(),
    resolved: false,
  };
  alerts.unshift(newAlert);
  res.status(201).json({ success: true, data: newAlert });
});

// PATCH /api/alerts/:id/resolve — Resolve an alert
router.patch("/:id/resolve", (req, res) => {
  const alert = alerts.find((a) => a.id === req.params.id);
  if (!alert) {
    return res
      .status(404)
      .json({ success: false, message: "Alert not found" });
  }
  alert.resolved = true;
  res.json({ success: true, data: alert });
});

module.exports = router;
