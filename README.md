## Veiled Vibes

Anonymous mutual-reveal dating web app with a dark, premium interface.

### Tech Stack

- Frontend: Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Zustand, Socket.io client
- Backend: Node.js, Express, TypeScript, MongoDB (Mongoose), Redis, Socket.io, JWT auth

### Folders

- `frontend` – Next.js application
- `backend` – Express + Socket.io API server

### Prerequisites

- Node.js 18+
- MongoDB Atlas connection string
- Redis (e.g. Upstash)

### Environment variables

Create `backend/.env`:

- `PORT` – backend port, e.g. `4000`
- `MONGO_URI` – MongoDB connection string
- `REDIS_URL` – Redis connection URL
- `JWT_SECRET` – strong secret string
- `CORS_ORIGIN` – frontend origin, e.g. `https://veiled-vibes.vercel.app`

Create `frontend/.env.local`:

- `NEXT_PUBLIC_API_URL` – backend base URL, e.g. `https://veiled-vibes-api.onrender.com`
- `NEXT_PUBLIC_SOCKET_URL` – Socket.io server URL (usually same as API URL)

### Install

```bash
cd backend
npm install

cd ../frontend
npm install
```

### Local development

```bash
cd backend
npm run dev

cd ../frontend
npm run dev
```

Visit `http://localhost:3000`.

### Production

- Frontend: deploy `frontend` to Vercel.
- Backend: deploy `backend` to Render or Railway as a Node service.
- Database: MongoDB Atlas.
- Redis: Upstash (or similar). Update environment variables accordingly.

