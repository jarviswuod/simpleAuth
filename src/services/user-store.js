import fs from "fs/promises";
import config from "../config.js";

const { usersFile } = config;

export async function readUsers() {
  try {
    const raw = await fs.readFile(usersFile, "utf8");
    return raw.trim() ? JSON.parse(raw) : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

export async function writeUsers(users) {
  const json = JSON.stringify(users, null, 2) + "\n";
  const tempFile = `${usersFile}.tmp`;
  await fs.writeFile(tempFile, json, "utf8");
  await fs.rename(tempFile, usersFile);
}
