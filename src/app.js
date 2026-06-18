import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth-routes.js";
import config from "./config.js";
import logger from "./utils/logger.js";
import jwt from "jsonwebtoken";

const app = express();

app.use(helmet());
app.use(express.json({ limit: config.requestBodyLimit }));
app.use(morgan("combined", { stream: logger.stream }));
app.use(rateLimit(config.rateLimitOptions));

app.get("/", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7);

    try {
      const payload = jwt.verify(token, config.jwtSecret);
      return res.json({
        message: `Welcome back, ${payload.username}!`,
        user: { id: payload.sub, username: payload.username },
      });
    } catch (err) {
      return res
        .status(401)
        .json({ error: "Invalid or expired token. Please login again." });
    }
  }

  return res.json({
    message:
      "Welcome to Simple Auth API. Register with POST /register, login with POST /login, then GET /profile with Bearer token.",
    endpoints: {
      register: "/register",
      login: "/login",
      profile: "/profile",
    },
  });
});

app.use("/", authRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

app.use((err, req, res, next) => {
  logger.error(err.message, { stack: err.stack });
  const status = err.status || 500;
  const message =
    config.env === "production" ? "Internal server error" : err.message;
  res.status(status).json({ error: message });
});

export default app;
