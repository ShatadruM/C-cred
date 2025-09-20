const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const redisClient = require("../utils/redisClient");

require('dotenv').config();

// Temporary hardcoded user
const USER = { userId: "admin", password: "1234" };

// Login
router.post("/login", (req, res) => {
  const { userId, password } = req.body;

  if (userId !== USER.userId || password !== USER.password)
    return res.status(401).json({ message: "Invalid credentials" });

  // Issue JWT
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// Logout
router.post("/logout", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(400).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  const decoded = jwt.decode(token);
  if (!decoded) return res.status(400).json({ message: "Invalid token" });

  // Calculate remaining TTL for Redis
  const expiresIn = decoded.exp * 1000 - Date.now();
  if (expiresIn > 0) {
    await redisClient.set(token, "blacklisted", { PX: expiresIn }); // PX = TTL in ms
  }

  res.json({ message: "Logged out successfully" });
});

module.exports = router;
