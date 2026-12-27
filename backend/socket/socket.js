const dotenv = require("dotenv");
dotenv.config();

const express = require("express"); // ← must be first
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const { app, server } = require("./socket/socket");
const authRoutes = require("./routes/auth.routes");
const messageRoutes = require("./routes/message.routes");

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({ 
  origin: "http://localhost:5173", 
  credentials: true 
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");
    server.listen(5000, () => console.log("Server running on port 5000 ✅"));
  })
  .catch((err) => console.log("MongoDB Error ❌:", err.message));