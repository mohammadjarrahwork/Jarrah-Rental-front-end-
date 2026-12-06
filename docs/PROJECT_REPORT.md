# CSCI426 Phase 2 Project Report

## Project overview

JARRAH Rental is a full-stack car-rental application. The React frontend preserves the Phase 1 design and communicates with a Node.js/Express REST API. MySQL managed locally through XAMPP/phpMyAdmin stores users, cars, bookings, and contact messages. Customers authenticate before booking, while administrator routes are protected by role-based access control.

## Project links

- GitHub source repository: https://github.com/mohammadjarrahwork/Jarrah-Rental-front-end-
- Local website: http://localhost:5173/

The website address is the local development URL and works when the frontend is running on the project computer.

## Requirements coverage

The Phase 2 implementation covers the mandatory backend, database, authentication, authorization, validation, error handling, and relational-data requirements. The optional administrator dashboard is also implemented. Deployment must still be completed using the actual group GitHub and Render/Railway accounts before submission.

## Technologies used

React, Vite, React Router, CSS, Node.js, Express, MySQL, `mysql2`, bcryptjs, JSON Web Tokens, Helmet, CORS, ESLint, and the Node built-in test runner.

## Database design

The relational model uses these relationships:

- One user can have many bookings.
- One car can appear in many bookings.
- A booking belongs to exactly one user and one car through foreign keys.
- A contact message may optionally belong to an authenticated user.

The MySQL schema is in `backend/schema.sql`; initial car records are in `backend/seed.sql`. The database can be inspected in phpMyAdmin at `http://localhost/phpmyadmin` after starting Apache and MySQL in XAMPP.

## Important code snippets

### Password hashing

```js
const passwordHash = await bcrypt.hash(password, 12);
```

The API stores `password_hash`, never the submitted password.

### Role protection

```js
router.post('/', authenticate, authorize('admin'), createCarHandler);
```

The JWT identifies the user and role; `authorize('admin')` rejects unauthorized users with HTTP 403.

### Relational booking query

```sql
SELECT b.id, u.full_name, c.name, b.pickup_date, b.return_date
FROM bookings b
JOIN users u ON u.id = b.user_id
JOIN cars c ON c.id = b.car_id;
```

## Validation and testing evidence

- Frontend ESLint: pass.
- Frontend production build: pass.
- Backend syntax checks: pass.
- Backend unit tests: five passing tests covering dates, refunds, late fees, email, and date validation.
- Live database/API testing was documented locally against the XAMPP MySQL service; production testing must be repeated after deployment.

## Screenshots included with this report

- `docs/screenshots/home.png`
- `docs/screenshots/cars.png`
- `docs/screenshots/login.png`
- `docs/screenshots/contract.png`
- `docs/screenshots/admin.png`

The screenshots should be captured from the running Phase 2 application after starting MySQL, the backend, and the frontend. They are submission evidence, not replacement documentation.

## Conclusion

The Phase 2 implementation converts the original static frontend into a database-backed rental application. Authentication, protected operations, server-side validation, CRUD APIs, and persistent booking data provide the required backend functionality while the existing visual identity remains in place.

## Future scope

Future improvements could include online payment processing, email booking confirmations, availability conflict detection by date range, automated deployment, richer analytics, and a customer booking history page.

## Group contribution statement

| Member | Contribution |
| --- | --- |
| Mohammad Jarrah | Frontend design and React integration; Node.js/Express API; authentication and RBAC; MySQL schema, seed data, validation; testing, deployment preparation, and final report |

Replace the placeholders with the group’s actual names and contributions before submission.
