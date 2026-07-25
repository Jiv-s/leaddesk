# LeadDesk Mini

A full-stack lead capture app with a public landing page and secure admin dashboard.

## Features

- Public lead capture form with client-side and server-side validation.
- MongoDB data storage.
- Admin login using JWT authentication.
- Admin dashboard at `/admin` with search and status toggle.
- Footer credit line: `Built for Digital Heroes Training Task`.

## Data Model

### Lead
- `name`: string, required
- `email`: string, required, valid email
- `budgetRange`: string, required
- `message`: string, required
- `status`: string, one of `New`, `Contacted`, `Closed`, default `New`
- timestamps: `createdAt`, `updatedAt`

### Admin
- `email`: string, required, unique
- `password`: string, hashed with bcrypt

## Auth Approach

- Admin login uses `/api/auth/login`.
- Valid credentials return a JWT token.
- Admin routes use a Bearer token in the `Authorization` header.
- Protected routes:
  - `GET /api/leads`
  - `PATCH /api/leads/:id/status`

## How to run

1. Install dependencies in `server`:
   ```bash
   cd server
   npm install
   ```

2. Create `.env` with:
   ```env
   PORT=4000
   MONGO_URI=<your mongodb uri>
   JWT_SECRET=<your secret>
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

4. Open:
   - Public landing page: `http://localhost:4000/`
   - Admin page: `http://localhost:4000/admin`

## Default credentials

- Email: `admin@digitalheroes.com`
- Password: `password123`

## Notes

- Database connection and admin seed run at server startup.
- The app serves static frontend files from `client/`.

## AI Usage

I used AI to help me build the app faster. I asked it how to connect the backend auth, lead routes, and frontend flow, then I changed the code myself, fixed the bugs, and made sure the app works end to end.
