const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

// Import routes
const traineeRoutes = require("./routes/trainees");
const alertRoutes = require("./routes/alerts");
const sessionRoutes = require("./routes/sessions");

// Import socket handler
const setupSockets = require("./sockets/realtime");

const app = express();
app.use(cors());
app.use(express.json());

// REST API Routes
app.use("/api/trainees", traineeRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/sessions", sessionRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "operational",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
    services: {
      database: "ready",
      aiEngine: "online (v4.2.1)",
      computeNodes: "24/32",
    },
  });
});

const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Initialize real-time socket handlers
setupSockets(io);

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║   🚀 TRX-AI Backend Server Running      ║
║   📡 Port: ${PORT}                         ║
║   🔌 Socket.IO: Active                  ║
║   📊 REST API: http://localhost:${PORT}/api ║
╚══════════════════════════════════════════╝
  `);
});
