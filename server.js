require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", tasksRouter);

// Health check
app.get("/", (req, res) => res.send({ ok: true }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
