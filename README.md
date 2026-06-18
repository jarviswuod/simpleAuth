# Simple Auth API

A minimal Node.js REST API with JWT authentication.

## Features

- `POST /register` to create a new user with a secure hashed password.
- `POST /login` to authenticate and receive a JWT.
- `GET /profile` protected route requiring a bearer token.
- Password hashing with `bcrypt`.
- Token creation and verification with `jsonwebtoken`.
- Simple JSON file backed user store.
- Basic request validation and logging.

## Requirements

- Node.js 18+ recommended

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from the example:

```bash
cp .env.example .env
```

3. Update `.env` with a strong secret and port if needed:

```ini
JWT_SECRET=replace_with_a_strong_random_secret
PORT=3000
```

4. Start the server:

```bash
npm start
```

5. Run tests:

```bash
npm test
```

## Home page

`GET /` returns a friendly welcome message and the available API endpoints. If a valid bearer token is provided, it also returns the authenticated user's profile.

## Environment

A `.env.example` file is included so you can copy it to `.env` and keep your local configuration private. The `.env` file is ignored by git.

## API

### Register

```http
POST /register
Content-Type: application/json

{
  "username": "alice",
  "password": "S3cureP@ssword"
}
```

Success response:

```json
{
  "message": "User registered successfully"
}
```

Invalid user data response:

```json
{
  "error": "Invalid username or password. Username must be 3-30 chars and alphanumeric/underscore. Password must be 8-128 chars."
}
```

### Login

```http
POST /login
Content-Type: application/json

{
  "username": "alice",
  "password": "S3cureP@ssword"
}
```

Success response:

```json
{
  "token": "<jwt-token>"
}
```

Invalid credentials response:

```json
{
  "error": "Invalid credentials"
}
```

### Profile

```http
GET /profile
Authorization: Bearer <jwt-token>
```

Success response:

```json
{
  "user": {
    "id": "...",
    "username": "alice"
  }
}
```

Unauthorized response:

```json
{
  "error": "Missing or invalid Authorization header"
}
```

## Notes

- The user store is persisted to `users.json`.
- Use a strong `JWT_SECRET` in production.
- Token lifetime is set to 15 minutes.
