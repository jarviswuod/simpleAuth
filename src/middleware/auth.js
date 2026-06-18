import jwt from "jsonwebtoken";
import config from "../config.js";
import logger from "../utils/logger.js";

export default function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "Missing or invalid Authorization header" });
  }

  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, config.jwtSecret);
    next();
  } catch (err) {
    logger.warn("JWT verification failed", { reason: err.message });
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
