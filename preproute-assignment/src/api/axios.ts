import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ENV } from '@/constants/env';
import { ROUTES } from '@/constants/routes';

export const axiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000, // 10 seconds — fail fast on hanging requests
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Attaches the JWT token to every outgoing request.
// Reads from localStorage directly to avoid a circular import with the Zustand store.
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const raw = localStorage.getItem('auth-storage');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const token: string | undefined = parsed?.state?.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Malformed storage — proceed without token
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Handles global error scenarios:
//   401 → token expired or invalid → clear auth and redirect to login
//   Other errors → pass through to the calling query/mutation for local handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Clear persisted auth state
      localStorage.removeItem('auth-storage');
      // Redirect to login — use window.location to work outside React tree
      window.location.href = ROUTES.LOGIN;
    }
    return Promise.reject(error);
  }
);