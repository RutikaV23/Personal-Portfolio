# Personal Portfolio

A single-page personal developer portfolio.

## Repository structure

- `frontend/` — React.js + Vite single-page application
- `backend/` — Node.js + Express.js API
- `database/` — MySQL schema

## Getting started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Database

Apply `database/schema.sql` to a local MySQL instance and set the connection
details in `backend/.env`.
