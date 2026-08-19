import axios from "axios";

// Local development uses Vite's /api proxy. Production is served by the
// same Express server, so /api remains same-origin there as well.
const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
