import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const NODE_ENV = env.NODE_ENV || "development";
const JWT_SECRET = env.JWT_SECRET || "supersecretkey";

if (NODE_ENV !== "production" && !env.JWT_SECRET) {
  console.warn(
    "Warning: JWT_SECRET is not set. Use a strong secret in production.",
  );
}

const usersFile = env.USERS_FILE
  ? path.resolve(env.USERS_FILE)
  : path.join(__dirname, "../data/users.json");

export default {
  env: NODE_ENV,
  port: Number(env.PORT) || 3000,
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: "15m",
  bcryptSaltRounds: 12,
  usersFile,
  requestBodyLimit: "10kb",
  rateLimitOptions: {
    windowMs: 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
  },
  passwordPolicy: {
    minLength: 8,
    maxLength: 128,
  },
  usernamePattern: /^[a-zA-Z0-9_]{3,30}$/,
};
