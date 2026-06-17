import axios from 'axios';
import { logEmailNotificationsFromResponse } from '../utils/emailConsole';

const api = axios.create({
  baseURL: 'https://elitevest.evalrexportfolio.com/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    if (config.data instanceof FormData) {
      const h = config.headers;
      if (h && typeof h.delete === 'function') {
        h.delete('Content-Type');
        h.delete('content-type');
      } else if (h) {
        delete h['Content-Type'];
        delete h['content-type'];
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    try {
      logEmailNotificationsFromResponse(response?.data);
    } catch {
      /* never break API responses */
    }
    return response;
  },
  (error) => {
    try {
      logEmailNotificationsFromResponse(error?.response?.data);
    } catch {
      /* ignore */
    }
    return Promise.reject(error);
  }
);

export default api;

