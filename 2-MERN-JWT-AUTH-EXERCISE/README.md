# Exercise 02: JWT Authentication with Secure Cookies

This is a standalone API project. It does not import or reuse Exercise 1 code.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `JWT_SECRET` to a random value (for example, run `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`).
3. Set `MONGO_URI` and the admin values. Use a strong `ADMIN_PASSWORD`.
4. Install dependencies with `npm install`.
5. Create the first admin once with `npm run create-admin`.
6. Remove `ADMIN_PASSWORD` from `.env` after the admin is created.
7. Start the API with `npm start`.

The API listens on `PORT` (5000 by default). Its MongoDB database should be named
`mern_fsd_jwt_auth`, separate from Exercise 1.

## Routes

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout` (authenticated)
- `GET /api/auth/me` (authenticated)
- `GET /api/users` (ADMIN)
- `GET /api/users/:id` (own profile or ADMIN)
- `PATCH /api/users/:id` (own profile or ADMIN)
- `DELETE /api/users/:id` (ADMIN)

Authentication uses an httpOnly `token` cookie. Registration always creates a USER;
only the one-time script creates the initial ADMIN.
