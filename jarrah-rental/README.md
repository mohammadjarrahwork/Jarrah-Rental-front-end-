# JARRAH Rental Frontend

This directory contains the React/Vite frontend for the CSCI426 Phase 2 project. It preserves the Phase 1 JARRAH Rental design while loading cars and saving bookings/contact messages through the Node.js API in `../backend`.

## Run locally

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` when the backend is not running at `http://localhost:5000/api`. See the repository-level [`README.md`](../README.md) for MySQL, backend, deployment, and report instructions.

## Validation

```powershell
npm run lint
npm run build
```
