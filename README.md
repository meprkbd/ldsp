# LDSP — Legal Document Search Portal

This repository contains a small full-stack project for a legal document search portal. It includes a Next.js frontend and a Node/Express backend. The root `package.json` contains helpful npm scripts to run the frontend and backend concurrently during development.

## Prerequisites

- Node.js (v18+ recommended)
- npm (8+ recommended)

## Quick setup

1. Install dependencies for the whole repository (root):

```bash
npm install
```

This will install dev tooling in the root. The frontend and backend also have their own dependencies; you can install them separately if you prefer:

```bash
npm --prefix frontend install
npm --prefix backend install
```

## Development (recommended)

The root `package.json` provides scripts that make development simple:

- `npm run frontend` — runs the frontend in development mode (Next.js)
- `npm run backend` — runs the backend in development mode
- `npm run dev` — runs both frontend and backend concurrently (uses `concurrently`)

To start both services at once:

```bash
npm run dev
```

Or run them individually in separate terminals:

```bash
npm run frontend
# in another terminal
npm run backend
```

Notes:

- The frontend is in the `frontend/` folder (Next.js). Typical Next.js dev server port is `3000`.
- The backend is in the `backend/` folder (Express). Check `backend/src/server.js` for the configured port.

## Building for production

Build and start the frontend (Next.js):

```bash
npm --prefix frontend run build
npm --prefix frontend run start
```

Start the backend in production mode (depending on backend scripts):

```bash
# If backend has start script
npm --prefix backend run start
# Otherwise run node directly (adjust path if needed):
node backend/src/server.js
```

## Environment variables

If the backend or frontend require environment variables, create `.env` files in the respective folders (`frontend/` and/or `backend/`). Example variables may include API base URLs, database credentials, or API keys. See `backend/src` and `frontend/src` for the places where env vars are read.

## Troubleshooting

- If the frontend cannot reach the backend, verify the backend is running and check what port it binds to in `backend/src/server.js`.
- If ports conflict, either change the port in code or set an environment variable if the server supports it.
- If an npm install fails, remove `node_modules` and reinstall:

```bash
rm -rf node_modules
npm install
```

## Useful commands summary

```bash
# Install everything
npm install

# Run both frontend and backend (development)
npm run dev

# Run frontend only (Next.js dev)
npm run frontend

# Run backend only
npm run backend

# Build & start frontend for production
npm --prefix frontend run build
npm --prefix frontend run start
```

## Where to look next

- Frontend source: `frontend/src`
- Backend source: `backend/src`
- Root npm scripts: `package.json`
