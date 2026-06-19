# Music Player Full-Stack

A full-stack music player application with a React + Vite frontend and Express + MongoDB backend.

## Project Structure

```
root/
├── client/    React + Vite frontend
├── server/    Express + MongoDB API
└── package.json
```

## Quick Start

1. Install dependencies for both client and server:

```bash
npm run install-all
```

2. Seed the database with sample songs (requires MongoDB running):

```bash
npm run seed
```

3. Start both services in development mode:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Commands

| Command | Description |
|---------|-------------|
| `npm run install-all` | Install deps in both client/ and server/ |
| `npm run dev` | Start backend (nodemon) + frontend (Vite) |
| `npm run seed` | Populate MongoDB with sample songs |

## API

All endpoints are prefixed with `/api/songs`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/songs` | Get all songs |
| GET | `/api/songs/:id` | Get a song by ID |
| POST | `/api/songs` | Add a new song |

## Tech Stack

- **Frontend**: React 19, Vite 8
- **Backend**: Express 5, Mongoose 9
- **Database**: MongoDB
