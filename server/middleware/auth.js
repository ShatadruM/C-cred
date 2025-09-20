const jwt = require("jsonwebtoken");
const redisClient = require("../utils/redisClient");
require('dotenv').config();

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "Unauthorized" });

    const token = authHeader.split(" ")[1];

    // Check if token is blacklisted in Redis
    const isBlacklisted = await redisClient.get(token);
    if (isBlacklisted)
      return res.status(401).json({ message: "Token has been revoked" });

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;
