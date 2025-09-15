const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");
const User = require("./models/User"); 
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose")
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
// app.use(helmet());

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// CORS should come before routes
app.use(cors({
  origin: "*", 
}))

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/pages", require("./routes/pages"));
app.use("/api/upload", require("./routes/upload"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/users", require("./routes/users"));

//  Error handler
app.use((err, req, res, next) => {
  res.status(res.statusCode || 500).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

async function ensureAdminUser() {
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const password = await bcrypt.hash("admin123", 10);
    await User.create({
      username: "admin",
      email: "admin@weeam.com",
      password,
      role: "admin"
    });
    console.log("Default admin user created.");
  }
}

// Call this after mongoose connects
mongoose.connection.once("open", () => {
  ensureAdminUser();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
