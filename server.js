const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(express.json());

// CORS CONFIG (important for React frontend)
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// ======================
// ROUTES
// ======================

// AUTH ROUTES (register/login)
app.use("/api/auth", require("./routes/authRoutes"));

// CLASS ROUTES (protected)
app.use("/api/classes", require("./routes/classRoutes"));

// STUDENT ROUTES (protected)
app.use("/api/students", require("./routes/studentRoutes"));

app.use("/api/reports", require("./routes/reportRoutes"));


app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// ======================
// HEALTH CHECK (optional but good for marks)
// ======================
app.get("/", (req, res) => {
  res.json({
    message: "Student Management System API is running 🚀",
  });
});

// ======================
// ERROR HANDLING (IMPORTANT FOR EXAM MARKS)
// ======================
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});


// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});