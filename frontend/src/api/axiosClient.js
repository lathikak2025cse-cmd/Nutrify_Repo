import axios from 'axios';
import { TOKEN_STORAGE_KEY } from '../utils/jwt';

const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');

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
    const requestUrl = error.config?.url || '';
    const isAuthEndpoint =
      requestUrl.includes('/login') || requestUrl.includes('/register');

    if (status === 401 && !isAuthEndpoint) {
      if (typeof data !== 'string' || !data.toLowerCase().includes('admin')) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        window.dispatchEvent(new Event('nutrify:unauthorized'));
      }
    }

    if (status === 429) {
      error.friendlyMessage =
        data?.message ||
        (typeof data === 'string'
          ? data
          : 'Too many requests. Please wait 5 minutes before trying again.');
    } else if (data?.message) {
      error.friendlyMessage = data.message;
    } else if (typeof data === 'string') {
      error.friendlyMessage = data;
    } else {
      error.friendlyMessage = error.message || 'Request failed';
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
