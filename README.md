# Chat App

A real-time one-to-one chat application.

## Features
- Signup and login with JWT authentication
- Real-time messaging with Socket.io
- Online/offline status

## Tech Stack
React, Vite, Tailwind CSS, Zustand, Node.js, Express, MongoDB

## Run locally
1. Start MongoDB.
2. Create `backend/.env` with `MONGO_URI` and `JWT_SECRET`.
3. Backend: `cd backend`, `npm install`, `npm run dev`
4. Frontend: `cd frontend`, `npm install`, `npm run dev`
5. Open http://localhost:5173
