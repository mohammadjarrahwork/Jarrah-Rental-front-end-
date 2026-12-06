# JARRAH Rental — CSCI426 Phase 2

JARRAH Rental is a responsive car-rental web application upgraded from the Phase 1 React frontend into a full-stack application. Customers can register, log in, browse database-backed cars, create bookings, generate a rental contract, and send contact messages. Administrators can manage cars and review or cancel bookings through protected routes.

## Technologies

- Frontend: React 19, React Router, Vite, CSS
- Backend: Node.js, Express, JWT, bcryptjs, Helmet, CORS
- Database: MySQL 8 through XAMPP/phpMyAdmin with foreign keys and relational tables
- Testing: Node’s built-in test runner, ESLint, Vite production build
- Deployment preparation: GitHub Pages-compatible Vite base path and Render configuration

## Project structure

```text
backend/                 Node.js REST API and MySQL schema
  schema.sql             users, cars, bookings, contact_messages
  seed.sql               initial fleet data
  src/                   routes, middleware, validation, database code
jarrah-rental/           React/Vite frontend
  src/pages/              public, auth, booking, and admin pages
  src/services/api.js    frontend-to-backend API client
docs/PROJECT_REPORT.md   final-report content and contribution template
render.yaml              Render backend deployment configuration
```

## Requirements

- Node.js 20 or newer
- XAMPP with MySQL and phpMyAdmin
- Docker Desktop is optional if XAMPP is unavailable

## Database and backend setup

1. Open a terminal in `backend/` and copy `.env.example` to `.env`.
2. Start XAMPP Control Panel and click **Start** beside **MySQL**. Apache is only needed if you want to open phpMyAdmin at `http://localhost/phpmyadmin`.

   Optional Docker alternative:

   ```powershell
   docker compose up -d
   ```

3. Install backend dependencies and initialize the schema/seed data:

   ```powershell
   npm install
   npm run db:init
   ```

4. Create an administrator account using temporary local environment variables. Do not commit these values:

   ```powershell
   $env:ADMIN_NAME = "Project Admin"
   $env:ADMIN_EMAIL = "admin@example.com"
   $env:ADMIN_PASSWORD = "change-this-password"
   npm run db:create-admin
   ```

5. Start the API:

   ```powershell
   npm run dev
   ```

The API runs at `http://localhost:5000`. Health check: `GET /api/health`.

## Verify the database in phpMyAdmin

1. In XAMPP Control Panel, start **MySQL**. Start **Apache** too if it is not already running.
2. Open `http://localhost/phpmyadmin`.
3. Confirm the `jarrah_rental` database appears in the left sidebar. If it does not, run `CREATE DATABASE jarrah_rental;` in the SQL tab, then run `npm run db:init` from `backend/`.
4. Open `jarrah_rental` and confirm the tables `users`, `cars`, `bookings`, and `contact_messages` exist.
5. Open the `cars` table and confirm it contains 20 seeded records. The `bookings` table should gain rows after a customer completes a booking.
6. In the SQL tab, useful checks are:

   ```sql
   SELECT COUNT(*) AS car_count FROM cars;
   SELECT * FROM users ORDER BY id DESC;
   SELECT b.id, u.email, c.name, b.pickup_date, b.return_date, b.status
   FROM bookings b
   JOIN users u ON u.id = b.user_id
   JOIN cars c ON c.id = b.car_id;
   ```

## Frontend setup

1. Open a second terminal in `jarrah-rental/` and copy `.env.example` to `.env`.
2. Install dependencies and start Vite:

   ```powershell
   npm install
   npm run dev
   ```

The frontend runs at `http://localhost:5173` and uses `VITE_API_URL` for the backend URL.

Useful verification commands:

```powershell
npm run lint
npm run build
```

From `backend/`:

```powershell
npm test
```

## Authentication and authorization

- Passwords are hashed with bcrypt and are never stored as plain text.
- Login/signup return short-lived JWT access tokens.
- Customers can create, view, update, and cancel their own bookings.
- Admin-only routes protect car CRUD, all-booking management, user listing, and contact-message management.
- The backend validates user input before database operations.
- `backend/.env.example` contains placeholders only; real secrets belong in local or hosting environment variables.

## Main API routes

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/signup` | Public | Register a customer |
| POST | `/api/auth/login` | Public | Log in and receive JWT |
| GET | `/api/cars` | Public | List/filter cars |
| POST/PUT/DELETE | `/api/cars` | Admin | Car CRUD |
| POST | `/api/bookings` | Customer | Create a booking |
| GET/PUT/DELETE | `/api/bookings` | Owner/Admin | Read, update, or cancel bookings |
| POST | `/api/contacts` | Public | Save a contact message |
| GET/DELETE | `/api/contacts` | Admin | Manage contact messages |

## Deployment preparation

The backend is prepared for Render through `render.yaml`. For deployment, provide a hosted MySQL-compatible database and set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, and the deployed frontend URL as `FRONTEND_URL`, then run the schema/seed setup against that database. The frontend accepts `VITE_API_URL` and `VITE_BASE_PATH` at build time for GitHub Pages.

Deployment has not been claimed as complete: it must still be performed and tested using the actual GitHub/Render accounts and production URLs.

## Screenshots

The original Phase 1 visual report is preserved at [`DR.FOUAD Report Project(Front-end).pdf`](<DR.FOUAD Report Project(Front-end).pdf>). Before final submission, capture the running Phase 2 Home, Cars, Login, Contract, and Admin screens and place them in `docs/screenshots/`; the report checklist is in [`docs/PROJECT_REPORT.md`](docs/PROJECT_REPORT.md).

## Report and contribution statement

Use [`docs/PROJECT_REPORT.md`](docs/PROJECT_REPORT.md) for the technologies section, architecture explanation, code snippets, testing evidence, conclusion, future scope, screenshot checklist, and group contribution statement. The generated Phase 2 report is [`CSCI426_Project_Phase2_JARRAH_Rental_Report.pdf`](docs/CSCI426_Project_Phase2_JARRAH_Rental_Report.pdf). Replace the member placeholders with the group's actual names before submission.

The GitHub Pages workflow is in [`.github/workflows/deploy-frontend.yml`](.github/workflows/deploy-frontend.yml), and backend tests run through [`.github/workflows/backend-ci.yml`](.github/workflows/backend-ci.yml). These workflows require the repository to be pushed to GitHub and the Pages environment/secrets to be configured.

See [`docs/DEPLOYMENT_CHECKLIST.md`](docs/DEPLOYMENT_CHECKLIST.md) for the remaining GitHub Pages, Render, hosted-MySQL, and final-submission steps.
