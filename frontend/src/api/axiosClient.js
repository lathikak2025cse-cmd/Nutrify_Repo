import axios from 'axios';
import { TOKEN_STORAGE_KEY } from '../utils/jwt';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const data = error.response?.data;

    if (status === 401) {
      // index.js AuthMiddleware sends plain string "Only Admins are Allowed" for non-admin role,
      // whereas invalid/missing JWT sends JSON { message: "Unauthorized User" | "Invalid token" }.
      if (typeof data !== 'string' || !data.toLowerCase().includes('admin')) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        window.dispatchEvent(new Event('nutrify:unauthorized'));
      }
    }

    if (status === 429) {
      error.friendlyMessage =
        typeof data === 'string'
          ? `${data} (Rate limit: max 5 attempts per 5 minutes)`
          : 'Too many requests. Please wait 5 minutes before trying again.';
    } else if (typeof data === 'string') {
      error.friendlyMessage = data;
    } else if (data?.message) {
      error.friendlyMessage = data.message;
    } else {
      error.friendlyMessage = error.message || 'Request failed';
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
