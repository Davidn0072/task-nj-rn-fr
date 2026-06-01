# Task App — Frontend (React Native / Expo)

Mobile app for task management, built with **Expo SDK 54**, **React Native**, and **TypeScript**.

> Aligned with `c:\44\DEV\React-Native\Danilov\260526\1\my-app\` (Expo `~54.0.34`, React Native `0.81.5`) for compatibility with the same Expo Go app.

## Phase 1 — Authentication

- Login and Register screens
- Real backend API (no mock data)
- JWT session persisted with AsyncStorage
- Auto-restore session on app launch
- Logout

## Phase 2 — Task Management

- Task list with pull-to-refresh
- Filter by status: All, Todo, In Progress, Done
- Create, view, edit, and delete tasks
- Connected to backend `/tasks` API

## Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:3000`
- Docker PostgreSQL (`nest-app-postgres`) if using the same setup as Backend

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure API URL** (optional)

   Copy `.env.example` to `.env` and set your backend URL:

   ```bash
   cp .env.example .env
   ```

   | Platform | Default URL |
   |----------|-------------|
   | iOS Simulator | `http://localhost:3000` |
   | Android Emulator | `http://10.0.2.2:3000` (automatic) |
   | Physical device | Your PC LAN IP, e.g. `http://192.168.1.10:3000` |

3. **Start the app**

   ```bash
   npm start
   ```

   Then press `a` for Android emulator, `i` for iOS simulator, or scan QR with **Expo Go** (SDK 54) on a physical device.

   If you see a version mismatch error, update Expo Go from the store or use an emulator — the project targets **SDK 54**, not SDK 56.

## Troubleshooting

### Browser: `Failed to fetch`

- Restart the **backend** after pulling changes (CORS is enabled for web).
- Backend must run: `cd Backend && npm run start:dev`
- Web app uses `http://localhost:3000` — same machine as the API.

### Phone: stuck loading / slow

- Phone and PC must be on the **same Wi‑Fi**.
- Backend listens on all interfaces (`0.0.0.0`) so the phone can connect.
- Expo Go auto-detects your PC IP — check Metro logs for `[API] Base URL: http://192.168.x.x:3000`.
- Allow **port 3000** in Windows Firewall if needed.
- Restart Expo: `npm start` → reload app.

### Postman works but app does not

Postman runs on the PC (`localhost`). The phone cannot use `localhost` — it needs your PC’s LAN IP (auto-detected in dev).

## Project structure

```
src/
├── api/           # HTTP client + auth API
├── config/        # API base URL
├── context/       # AuthContext (session state)
├── navigation/    # React Navigation
├── screens/       # Login, Register, TaskList, Create, Edit, Details
├── storage/       # AsyncStorage helpers
└── types/         # TypeScript types
```

## Backend endpoints used

**Auth:** `POST /auth/register`, `POST /auth/login`, `GET /auth/me`

**Tasks:** `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id`

## App flow (after login)

1. **Task list** — tap filter chips, pull to refresh, **+** to create
2. **Task details** — tap a task
3. **Edit / Delete** — from details screen
