# Development Plan — Music Player Full-Stack

## Overview

Build a full-stack music player application with a React + Vite frontend (cloned from an existing repo) and a new Express + MongoDB backend. The two services run side by side, with the frontend proxying API calls to the backend during development.

---

## Task Breakdown

### Phase 1 – Repository Setup

| # | Task | Description |
|---|------|-------------|
| 1.1 | Create GitHub repository | Create a new empty repository named `music-player-fullstack` on GitHub. Do not initialize with README, .gitignore, or license (the root will be set up locally). |
| 1.2 | Clone the empty repo | Clone the empty repository to your local machine so the root folder exists and is a git working tree. |
| 1.3 | Create `client` and `server` directories | Inside the root, run `mkdir client server` to create the two subfolders that will hold the frontend and backend respectively. |

---

### Phase 2 – Frontend Integration

| # | Task | Description |
|---|------|-------------|
| 2.1 | Clone the existing frontend repo | Clone `https://github.com/gdanielvivek-tech/Mini-project` into a **temporary** directory outside the new project folder (e.g., `/tmp/mini-project-clone`). |
| 2.2 | Copy frontend files into `client/` | Copy all files and folders from the temporary clone into the `client/` folder. **Exclude the `.git/` directory** so that the frontend's git history is not carried over and version control is managed solely by the root repo. |
| 2.3 | Verify the `client/` structure | Confirm that `client/` contains `package.json`, `vite.config.js`, `src/`, `public/`, `index.html`, and any other expected files from the original project. |
| 2.4 | Clean up the temporary clone | Remove the temporary clone directory to keep your filesystem clean. |
| 2.5 | Commit the frontend | Stage all files in `client/` and make an initial commit (e.g., `feat: add existing React + Vite frontend`). |

---

### Phase 3 – Backend Scaffolding

| # | Task | Description |
|---|------|-------------|
| 3.1 | Initialize Node.js project in `server/` | Run `npm init -y` inside `server/` to create a `package.json` with default values. |
| 3.2 | Install production dependencies | Run `npm install express mongoose cors dotenv` inside `server/`. These provide the web framework, MongoDB ODM, CORS middleware, and environment-variable loading respectively. |
| 3.3 | Install dev dependency (nodemon) | Run `npm install -D nodemon` inside `server/`. Nodemon will watch for file changes and automatically restart the server during development. |
| 3.4 | Create `.env` file | Create `server/.env` with two variables: `PORT=5000` and `MONGO_URI=mongodb://localhost:27017/music-player`. The MONGO_URI can later be swapped for an Atlas connection string. |
| 3.5 | Create `server/index.js` – entry point | Write the main server file that: (a) loads dotenv, (b) creates an Express app, (c) applies `express.json()` and `cors()` middleware, (d) connects to MongoDB via Mongoose, (e) mounts song routes at `/api/songs`, (f) defines a `GET /` health-check route that returns `{ message: "API is running" }`, and (g) listens on the configured PORT. |
| 3.6 | Create Mongoose Song model | In `server/models/Song.js`, define a Mongoose schema with fields: `title` (String, required), `artist` (String, required), `album` (String, optional), `duration` (Number, seconds, optional), `fileUrl` (String, optional), `coverUrl` (String, optional). Enable `timestamps: true` to auto-manage `createdAt` and `updatedAt`. Export the model. |
| 3.7 | Create songs router | In `server/routes/songs.js`, create an Express router with three endpoints: |
| 3.7a | `GET /api/songs` | Query all Song documents, sort by `createdAt` descending (newest first), and return the array as JSON. |
| 3.7b | `GET /api/songs/:id` | Find a song by its MongoDB `_id`. If not found, respond with 404 and `{ message: "Song not found" }`. Otherwise return the song JSON. |
| 3.7c | `POST /api/songs` | Create a new Song document from `req.body`, save it, and respond with 201 and the saved document. Wrap in a try/catch that returns 400 with validation error details on failure. |
| 3.8 | Create seed script | In `server/seed.js`, write a script that: (a) loads dotenv, (b) connects to MongoDB, (c) optionally drops the existing songs collection, (d) inserts an array of 5–10 sample songs (with realistic title/artist/album/duration/coverUrl fields), (e) logs the number of inserted documents, and (f) disconnects. The script should be runnable via `node seed.js`. |

---

### Phase 4 – Connect Frontend to Backend

| # | Task | Description |
|---|------|-------------|
| 4.1 | Configure Vite proxy | In `client/vite.config.js`, add a `server.proxy` rule: requests starting with `/api` are forwarded to `http://localhost:5000`. This prevents CORS issues during development and lets the frontend use relative URLs like `/api/songs`. |
| 4.2 | Identify frontend components that display song data | Read the existing React components in `client/src/` to find where song lists, player controls, and album art are rendered. Note which files need modification. |
| 4.3 | Replace hardcoded song data with API fetch | In the component that renders the song list, replace static song arrays with a `fetch('/api/songs')` call inside a `useEffect`. Store the result in a `useState` variable. Add a loading state and an error state (e.g., display a "Failed to load songs" message on network error). |
| 4.4 | Update player to use dynamic song data | Modify the audio player component so that when a song is selected, it reads `fileUrl` and `coverUrl` from the fetched data (instead of hardcoded paths). Ensure audio elements and image sources point to these dynamic values. |
| 4.5 | Test the proxy connection | Start both servers (backend on :5000, frontend on :5173) and verify that the frontend can successfully fetch songs from `/api/songs` through the Vite proxy. Check the browser's Network tab for a 200 response. |

---

### Phase 5 – Root-Level Orchestration Scripts

| # | Task | Description |
|---|------|-------------|
| 5.1 | Create root `package.json` | In the repository root, create a `package.json` with `{ "private": true, "scripts": {} }`. It should not have a `name` or `main` field since it is purely an orchestrator. |
| 5.2 | Install `concurrently` at root | Run `npm install -D concurrently` in the root. This package allows running multiple commands (frontend + backend) in a single terminal with merged output. |
| 5.3 | Define `install-all` script | Add a script: `"install-all": "npm --prefix client install && npm --prefix server install"`. This installs dependencies for both sub-projects in one command. |
| 5.4 | Define `dev` script | Add: `"dev": "concurrently \"npm --prefix server run dev\" \"npm --prefix client run dev\""`. The backend dev script should use nodemon (add `"dev": "nodemon index.js"` to server's `package.json` scripts). The client dev script is the default Vite `"dev"`. |
| 5.5 | Define `start` script | Add: `"start": "concurrently \"npm --prefix server start\" \"npm --prefix client run preview\""`. This starts the backend in normal mode and the Vite preview server (for production-like local testing). |
| 5.6 | Define `seed` script (optional) | Add: `"seed": "npm --prefix server run seed"` (first add `"seed": "node seed.js"` to server's `package.json` scripts). |

---

### Phase 6 – Verification & Final Commit

| # | Task | Description |
|---|------|-------------|
| 6.1 | Run `npm run install-all` | Execute from root to install all dependencies for both `client/` and `server/`. Resolve any installation errors. |
| 6.2 | Ensure MongoDB is running | Start a local MongoDB instance (e.g., `mongod` or via Docker: `docker run -d -p 27017:27017 mongo`) or point `MONGO_URI` to a MongoDB Atlas cluster. |
| 6.3 | Run the seed script | Execute `npm run seed` from root to populate the database with sample songs. Verify the output confirms documents were inserted. |
| 6.4 | Start the full stack with `npm run dev` | Run from root. Check that: the backend logs "Server running on port 5000" and "Connected to MongoDB", and the Vite frontend starts without errors. |
| 6.5 | Open the frontend in a browser | Navigate to the Vite dev URL (typically `http://localhost:5173`). Confirm that the page loads, songs appear in the list (fetched from the API), and the player can select/play a song. |
| 6.6 | Commit the complete project | Stage all files (root `package.json`, `client/`, `server/`) and commit (e.g., `feat: complete full-stack music player with React frontend and Express/MongoDB backend`). Push to GitHub. |

---

## Expected Final Structure

```
root/
├── client/                    # React + Vite frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── public/
│   └── src/                   # React components, styles, etc.
├── server/                    # Express + MongoDB backend
│   ├── package.json
│   ├── .env                   # PORT, MONGO_URI
│   ├── index.js               # Entry point
│   ├── models/
│   │   └── Song.js            # Mongoose schema/model
│   ├── routes/
│   │   └── songs.js           # API route handlers
│   └── seed.js                # Database seeder
├── package.json               # Root orchestrator (concurrently)
└── README.md
```
