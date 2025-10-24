import axios from 'axios';

// Simple API configuration
const isDev = import.meta.env.DEV;
const baseURL = import.meta.env.VITE_API_URL || (isDev ? 'http://localhost:8080' : 'https://api.neural-decks.com');

// Create axios instance
export const api = axios.create({
    baseURL,
    timeout: 10000,
});

// Simple API methods
export const apiClient = {
    get: (url: string) => api.get(url),
    post: (url: string, data?: any) => api.post(url, data),
    put: (url: string, data?: any) => api.put(url, data),
    delete: (url: string) => api.delete(url),
};

// Auth endpoints
export const authApi = {
    getCurrentUser: () => apiClient.get('/auth/me'),
    logout: () => apiClient.post('/auth/logout'),
    refreshToken: () => apiClient.post('/auth/refresh'),
    handleGoogleCallback: (code: string, state?: string) => apiClient.get(`/auth/google/callback?code=${code}&state=${state}`),
};
