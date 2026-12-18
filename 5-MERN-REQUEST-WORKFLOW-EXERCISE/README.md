# Exercise 05 – MERN Request Workflow

Standalone full-stack loan request workflow for the T.I.M.E MERN FSD Exercise 05 specification.

## Structure
- `server/` Express + MongoDB API
- `client/` React + Vite application

## Server setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and a strong JWT_SECRET
npm start
```
Health check: `http://localhost:5000/health`
Create the one ADMIN account after configuring `.env`:
```bash
node scripts/createAdmin.js
```
Remove `ADMIN_PASSWORD` from `.env` after creating the admin.

## Client setup
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api` to `http://localhost:5000`.

## Production
- Render root directory: `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`; build `npm install`; start `npm start`.
- Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d`, and `NODE_ENV=production` in Render.
- Replace `YOUR-BACKEND.onrender.com` in `client/vercel.json` with your Render service hostname.
- Vercel root directory: `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`; build `npm run build`; output `dist`.

Never commit `.env`, real credentials, or `node_modules`.

## Workflow
USER creates a DRAFT, edits it while DRAFT, submits it to PENDING, or discards it (soft delete). Owner can cancel PENDING. ADMIN can approve/reject PENDING. DRAFTs are private from ADMIN. End states are read-only. Backend is authoritative for access and state transitions.

## Important
Run the full 30 API and 28 browser tests from the supplied problem statement before treating this exercise as complete. Review `npm audit` output after installing dependencies. This generated starter has not been run against your Atlas credentials or deployed to Render/Vercel.
