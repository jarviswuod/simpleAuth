import { validateUsername, validatePassword } from "../utils/validators.js";
import {
  registerUser,
  authenticateUser,
  getUserProfile,
} from "../services/auth-service.js";
import logger from "../utils/logger.js";

export async function register(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!validateUsername(username) || !validatePassword(password)) {
      return res.status(400).json({
        error:
          "Invalid username or password. Username must be 3-30 chars and alphanumeric/underscore. Password must be 8-128 chars.",
      });
    }

    const result = await registerUser(username, password);
    if (result.error) {
      return res.status(result.status).json({ error: result.error });
    }

    logger.info("Registered new user", { username });
    return res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Username and password are required" });
    }

    const result = await authenticateUser(username, password);
    if (result.error) {
      return res.status(result.status).json({ error: result.error });
    }

    logger.info("User logged in", { username });
    return res.json({ token: result.token });
  } catch (err) {
    next(err);
  }
}

export async function profile(req, res, next) {
  try {
    const result = await getUserProfile(req.user.sub);
    if (result.error) {
      return res.status(result.status).json({ error: result.error });
    }

    return res.json({ user: result.profile });
  } catch (err) {
    next(err);
  }
}
