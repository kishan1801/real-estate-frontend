// src/services/api.js
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

console.info("[api] baseURL:", baseURL);

const api = axios.create({
  baseURL,
  headers: { Accept: 'application/json' }
});

// attach token if present
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, err => Promise.reject(err));

export default api;
