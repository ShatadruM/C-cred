const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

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

// Logout (stateless, just a client-side action)
router.post("/logout", (req, res) => {
  // On client, remove the JWT from localStorage or cookie
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
