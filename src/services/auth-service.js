import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../config.js";
import { readUsers, writeUsers } from "./user-store.js";

export async function registerUser(username, password) {
  const users = await readUsers();
  if (users.some((user) => user.username === username)) {
    return { error: "Username already exists", status: 409 };
  }

  const passwordHash = await bcrypt.hash(password, config.bcryptSaltRounds);
  const newUser = { id: Date.now().toString(), username, passwordHash };

  users.push(newUser);
  await writeUsers(users);

  return { user: { id: newUser.id, username: newUser.username }, status: 201 };
}

export async function authenticateUser(username, password) {
  const users = await readUsers();
  const user = users.find((item) => item.username === username);
  if (!user) {
    return { error: "Invalid credentials", status: 401 };
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    return { error: "Invalid credentials", status: 401 };
  }

  const token = jwt.sign(
    { sub: user.id, username: user.username },
    config.jwtSecret,
    {
      expiresIn: config.jwtExpiresIn,
    },
  );

  return { token, status: 200 };
}

export async function getUserProfile(userId) {
  const users = await readUsers();
  const user = users.find((item) => item.id === userId);
  if (!user) {
    return { error: "User not found", status: 404 };
  }

  const { passwordHash, ...profile } = user;
  return { profile, status: 200 };
}
