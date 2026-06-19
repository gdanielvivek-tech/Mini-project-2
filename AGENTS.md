# AGENTS.md — music-player-fullstack

## Project type

Full-stack music player: React + Vite frontend (cloned from external repo) talks to an Express + MongoDB backend through a Vite dev proxy.

## Directory layout

```
root/              orchestrator package.json (concurrently)
├── client/        React + Vite frontend (cloned from Mini-project repo)
├── server/        Express + MongoDB backend
│   ├── index.js   entry point
│   ├── models/Song.js
│   ├── routes/songs.js
│   └── seed.js    database seeder
└── package.json   root scripts
```

## Key commands (run from root)

| Command | Action |
|---------|--------|
| `npm run install-all` | Install deps in both `client/` and `server/` |
| `npm run dev` | Start both services via concurrently (backend nodemon + Vite dev) |
| `npm run seed` | Populate MongoDB with sample songs |

## Ports & proxy

- Backend runs on **port 5000**
- Frontend runs on **port 5173** (Vite default)
- Vite config proxies `/api/*` requests to `localhost:5000` — no CORS issues in dev

## Backend conventions

- All API routes under `/api/songs`
- Mongoose `timestamps: true` on Song model (auto `createdAt`/`updatedAt`)
- `.env` file in `server/` with `PORT` and `MONGO_URI`
- Health check at `GET /` responds `{ message: "API is running" }`

## Frontend conventions

- Song data fetched via `fetch('/api/songs')` in `useEffect` on mount
- Player reads `fileUrl` and `coverUrl` from fetched song objects
- No Axios — uses native `fetch`

## Setup flow

1. Create empty GitHub repo, clone locally, create `client/` and `server/`
2. Clone `https://github.com/gdanielvivek-tech/Mini-project` → copy into `client/` (no `.git`)
3. Build `server/` from scratch (Express + Mongoose + routes + seed)
4. Wire up Vite proxy and update React components to use API
5. Create root orchestrator with concurrently scripts
