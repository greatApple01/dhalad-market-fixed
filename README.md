DHalad Online Market (fixed)
---------------------------
This is a fixed, ready-to-run MERN starter project (backend + frontend).
Frontend uses Vite (ESM) + React + Tailwind. Backend uses Express + Mongoose + JWT auth.

Quick start (two terminals):
1) Backend
   cd backend
   cp .env.example .env
   # edit .env: set MONGO_URI and JWT_SECRET
   npm install
   npm run seed
   npm run dev

2) Frontend
   cd frontend
   npm install
   npm run dev
   Open http://localhost:5173

Notes:
- Node.js >=18 is recommended.
- If you update JWT_SECRET, old tokens will be invalidated.
