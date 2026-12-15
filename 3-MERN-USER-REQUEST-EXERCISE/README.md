# Exercise 03: User and Request Models

This project adds bank loan requests to the cookie-authenticated API. It uses its own
database (`mern_fsd_bank_requests`) and does not modify Exercise 1 or Exercise 2.
The authentication, user model, cookie middleware and admin setup are reused from Exercise 2.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `JWT_SECRET` to a new random value (for example, run
   `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`).
3. Configure MongoDB and a strong `ADMIN_PASSWORD`.
4. Install dependencies with `npm install`.
5. Create the first admin with `npm run create-admin`, then remove `ADMIN_PASSWORD`
   from `.env`.
6. Start the API with `npm start`.

## Routes

- `GET /health`
- `/api/auth/*` — register, login, logout and current user
- `POST /api/requests` — USER creates a request
- `GET /api/requests/my` — USER lists their requests
- `GET /api/requests` — ADMIN lists all requests
- `GET /api/requests/:id` — owner or ADMIN reads a populated request
- `PATCH /api/requests/:id` — owner edits a pending request
- `PATCH /api/requests/:id/cancel` — owner cancels a pending request
- `PATCH /api/requests/:id/status` — ADMIN approves or rejects a pending request
- `/api/users/*` — ADMIN-only user listing, details, requests and deletion

Deleting a USER also deletes that user's requests. Requests cannot be deleted directly;
owners cancel them instead.
