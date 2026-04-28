# EPHEMERAL — Raw Protocol Chat

A full-stack real-time anonymous chatroom with self-destructing messages.

## Tech Stack
- **Frontend:** React.js + Tailwind CSS v4 + Vite
- **Backend:** Node.js + Express.js + Socket.IO
- **Database:** MongoDB with TTL auto-delete
- **Design:** Neo-Brutalist / Calm Brutalist

## Quick Start

### 1. Start MongoDB
Ensure MongoDB is running on `localhost:27017`

### 2. Start Backend
```bash
cd server
npm install
npm run dev
```

### 3. Start Frontend
```bash
cd client
npm install
npm run dev
```

### 4. Open Browser
Visit `http://localhost:5173`

## Features
- Instant anonymous join (no signup)
- Create/Join rooms with shareable codes
- Real-time messaging via Socket.IO
- Code snippet sharing with copy-to-clipboard
- 24-hour auto-delete via MongoDB TTL indexes
- Typing indicators & user presence
- Brutalist UI with Space Grotesk typography
