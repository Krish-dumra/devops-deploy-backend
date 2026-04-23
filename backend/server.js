require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ── Health check (used by deploy script phase6_verify.sh) ──
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend is running!",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

// ── Sample routes ──
app.get("/api", (req, res) => {
  res.json({ message: "Welcome to the Demo API!" });
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "User" },
    { id: 3, name: "Charlie", role: "User" },
  ]);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }
  res.json({ success: true, message: `Thanks ${name}, we got your message!` });
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
});
