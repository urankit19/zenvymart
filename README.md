# ZenvyMart fixes applied

- Fixed product/category API response handling.
- Product listing supports category ObjectId and slug.
- Product details can load products from the backend.
- Fixed category slug compatibility.
- Added Vite `/api` proxy to backend `http://localhost:5000`.
- Frontend API client now uses `/api` instead of hard-coded localhost URL.
- Backend CORS accepts localhost and 127.0.0.1 Vite origins.

## Run

Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend (separate terminal):
```bash
cd frontend
npm install
npm run dev
```

After changing `vite.config.js`, restart the frontend Vite server.
