import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Shared axios instance. withCredentials sends the httpOnly auth cookies.
export const api = axios.create({
  baseURL,
  withCredentials: true,
});

// On a 401, try a single token refresh and replay the original request once.
// Avoids infinite loops by tagging retried requests and skipping auth routes.
let refreshing = null;

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const { config, response } = error;
    const url = config?.url || '';
    const isAuthRoute = url.includes('/auth/login') || url.includes('/auth/refresh');

    if (response?.status === 401 && !config.__isRetry && !isAuthRoute) {
      try {
        refreshing = refreshing || api.post('/auth/refresh');
        await refreshing;
        refreshing = null;
        config.__isRetry = true;
        return api(config);
      } catch (refreshErr) {
        refreshing = null;
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(error);
  }
);

/** Extract a human-readable message from an axios error. */
export function errMessage(error, fallback = 'Something went wrong') {
  return error?.response?.data?.error?.message || error?.message || fallback;
}

/** Absolute URL for a media path (handles both relative /public and API URLs). */
export function mediaUrl(url) {
  return url || '';
}
