import fs from "fs/promises";
import path from "path";
import request from "supertest";
import { expect } from "chai";

const tempUsersFile = path.join(process.cwd(), "test", "users.test.json");
process.env.USERS_FILE = tempUsersFile;
process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret";
process.env.NODE_ENV = "test";

const { default: app } = await import("../src/app.js");

async function resetUsers(data = []) {
  await fs.writeFile(
    tempUsersFile,
    JSON.stringify(data, null, 2) + "\n",
    "utf8",
  );
}

before(async () => {
  await resetUsers([]);
});

after(async () => {
  try {
    await fs.unlink(tempUsersFile);
  } catch (err) {
    // ignore cleanup failure
  }
});

describe("Simple Auth API", () => {
  it("should return a welcome message at /", async () => {
    const res = await request(app).get("/");
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("message");
    expect(res.body.endpoints).to.include.keys("register", "login", "profile");
  });

  it("should register a new user successfully", async () => {
    const res = await request(app)
      .post("/register")
      .send({ username: "testuser", password: "StrongPass123" });

    expect(res.status).to.equal(201);
    expect(res.body).to.deep.equal({ message: "User registered successfully" });
  });

  it("should reject registration with a duplicate username", async () => {
    await request(app)
      .post("/register")
      .send({ username: "duplicate", password: "StrongPass123" });

    const res = await request(app)
      .post("/register")
      .send({ username: "duplicate", password: "StrongPass123" });

    expect(res.status).to.equal(409);
    expect(res.body).to.deep.equal({ error: "Username already exists" });
  });

  it("should reject invalid login credentials", async () => {
    const res = await request(app)
      .post("/login")
      .send({ username: "unknown", password: "nope" });

    expect(res.status).to.equal(401);
    expect(res.body).to.deep.equal({ error: "Invalid credentials" });
  });

  it("should login successfully and return a token", async () => {
    await request(app)
      .post("/register")
      .send({ username: "loginuser", password: "StrongPass123" });

    const res = await request(app)
      .post("/login")
      .send({ username: "loginuser", password: "StrongPass123" });

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("token");
  });
});
