<<<<<<< HEAD
# Securely

Securely is a full-stack authentication app built with React, Express, and MongoDB. It demonstrates a layered Express API and an MVVM-style React client, with cookie-based sessions and automatic access-token refresh.

## Features

- Register and sign in with normalized email addresses
- Hash passwords with bcrypt before storing them
- Store users and refresh-session records in MongoDB
- Protect account and user-directory endpoints with an encrypted access token in an HttpOnly cookie
- Rotate one-time refresh tokens and expire their database sessions
- Automatically refresh access tokens and return to sign-in when the session expires
- Load and cache client data with TanStack Query
- Use a shared Axios client for API requests and refresh handling
- Apply Helmet, credentialed CORS, request-size limits, and rate limits to authentication endpoints
- Responsive sign-in, registration, and account-directory screens

## Tech stack

**Client:** React, Vite, Axios, TanStack Query  
**Server:** Node.js, Express, Mongoose, MongoDB  
**Authentication:** bcryptjs, jose, jsonwebtoken, HttpOnly cookies

## Project structure

```text
client/
  src/
    api/                 Axios client and refresh interceptor
    components/          Shared React components
    models/              Auth and user API models
    query/               TanStack Query client and keys
    viewmodels/          Authentication state and actions
    views/               Sign-in and dashboard views
server/
  server.js              Development entry point
  src/
    config/              MongoDB connection
    controllers/         HTTP request handlers
    middleware/          Authentication and error handling
    models/              Mongoose schemas
    routes/              Express API routes
    services/            Authentication and token logic
```

## Getting started

### Requirements

- Node.js 22 or newer
- MongoDB running locally, or a MongoDB Atlas database

### Configure the server

From the `server` directory, install dependencies and copy the example environment file:

```powershell
npm install
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env` instead.

Edit `server/.env` and set:

| Variable         | Purpose                                                          |
| ---------------- | ---------------------------------------------------------------- |
| `ACCESS_SECRET`  | Secret used to encrypt access tokens                             |
| `REFRESH_SECRET` | Secret used to sign refresh tokens                               |
| `CLIENT_URL`     | Client origin allowed by CORS (default: `http://localhost:5173`) |
| `MONGODB_URI`    | Local or Atlas MongoDB connection string                         |
| `NODE_ENV`       | Use `development` locally and `production` when deployed         |

Replace both example secret values with separate, randomly generated secrets. The local MongoDB URI in `.env.example` assumes MongoDB is available at `127.0.0.1:27017`; for Atlas, copy the URI from **Connect > Drivers** in Atlas.

Start the API:

```powershell
npm run dev
```

The API listens on `http://localhost:5000`.

### Start the client

In a second terminal:

```powershell
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, typically `http://localhost:5173`. Vite proxies `/api` requests to the local Express API.

## API routes

| Method | Route                | Description                                      | Authentication |
| ------ | -------------------- | ------------------------------------------------ | -------------- |
| `POST` | `/api/auth/register` | Create an account and start a session            | No             |
| `POST` | `/api/auth/login`    | Sign in and start a session                      | No             |
| `POST` | `/api/auth/refresh`  | Rotate the refresh session and issue new cookies | Refresh cookie |
| `POST` | `/api/auth/logout`   | Revoke the refresh session and clear cookies     | Refresh cookie |
| `GET`  | `/api/me`            | Return the current account and session expiry    | Access cookie  |
| `GET`  | `/api/users`         | Return up to 100 registered users                | Access cookie  |

Registration and login accept JSON in this shape:

```json
{
  "email": "person@example.com",
  "password": "a-password-with-at-least-8-characters"
}
```

The client sends cookies automatically. Access and refresh tokens are not stored in `localStorage` or exposed to client-side JavaScript.

## Session and security notes

- In development, access tokens expire after 30 seconds and refresh tokens after 60 seconds to make expiry testing quick.
- In production, access tokens expire after 15 minutes and refresh tokens after 7 days.
- Cookies are HttpOnly and SameSite strict; the Secure flag is enabled in production. Deploy behind HTTPS.
- Refresh-token identifiers are stored in MongoDB and consumed when refreshed or logged out. Expired session records use a MongoDB TTL index.
- Login and registration share a limit of 20 requests per 15-minute window.
- The user-directory endpoint is available to any authenticated account and returns email addresses. Add authorization roles before exposing it in a multi-user production application.

Never commit `server/.env` or share its contents. Keep the two secrets distinct and replace the example values before deployment.
=======
# Auth_2.0
Auth_2.0
>>>>>>> 4f0b96e498aca1f073000f1e4d9e02767c82ee07
