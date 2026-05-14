const express = require("express");
const router = express.Router();

// In-memory trainee store (replace with MongoDB later)
const trainees = [
  {
    id: "TR-0891",
    name: "Alex Thompson",
    role: "Support Lead",
    squad: "Delta-9",
    zone: "Sector 4A",
    status: "Optimal",
    efficiency: 91,
    pulse: 74,
    emotion: "Focused",
    grade: "A",
  },
  {
    id: "TR-0893",
    name: "Sarah Miller",
    role: "Emergency Response",
    squad: "Delta-9",
    zone: "Sector 2B",
    status: "Warning",
    efficiency: 78,
    pulse: 112,
    emotion: "Anxious",
    grade: "B+",
  },
  {
    id: "TR-0902",
    name: "James Wilson",
    role: "Communication",
    squad: "Delta-9",
    zone: "Sector 1C",
    status: "Optimal",
    efficiency: 95,
    pulse: 68,
    emotion: "Calm",
    grade: "A+",
  },
  {
    id: "TR-0925",
    name: "Priya Sharma",
    role: "Incident Manager",
    squad: "Delta-9",
    zone: "Sector 3D",
    status: "Optimal",
    efficiency: 88,
    pulse: 82,
    emotion: "Focused",
    grade: "A",
  },
  {
    id: "TR-0931",
    name: "David Chen",
    role: "Field Medic",
    squad: "Echo-3",
    zone: "Sector 5E",
    status: "Optimal",
    efficiency: 84,
    pulse: 76,
    emotion: "Calm",
    grade: "A-",
  },
  {
    id: "TR-0944",
    name: "Maria Garcia",
    role: "Hazard Specialist",
    squad: "Echo-3",
    zone: "Sector 6F",
    status: "Optimal",
    efficiency: 90,
    pulse: 70,
    emotion: "Focused",
    grade: "A",
  },
];

// GET /api/trainees — Get all trainees
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: trainees.length,
    data: trainees,
  });
});

// GET /api/trainees/:id — Get single trainee
router.get("/:id", (req, res) => {
  const trainee = trainees.find((t) => t.id === req.params.id);
  if (!trainee) {
    return res
      .status(404)
      .json({ success: false, message: "Trainee not found" });
  }
  res.json({ success: true, data: trainee });
});

module.exports = router;
