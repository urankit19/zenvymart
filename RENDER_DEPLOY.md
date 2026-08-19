# ZenvyMart — Single Render Deployment

This version serves the React/Vite frontend and Express API from the same Render Web Service.

## Render settings

- Root Directory: leave blank
- Build Command: `npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend`
- Start Command: `npm start --prefix backend`

## Environment variables

Set these in Render (do not commit `.env`):

- `MONGODB_URI`
- `JWT_SECRET`
- `NODE_ENV=production`
- `COOKIE_SECURE=true`
- `CLIENT_URL=https://zenvymart.onrender.com`

`PORT` is provided by Render.

## Local development

Run backend and frontend separately as before. Vite proxies `/api` to `http://localhost:5000`.
