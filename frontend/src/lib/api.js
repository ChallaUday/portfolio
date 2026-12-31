import axios from 'axios';
const baseURL = import.meta.env.VITE_API_URL
    ? `${String(import.meta.env.VITE_API_URL).replace(/\/+$/, '')}/api`
    : '/api';
export const api = axios.create({
    baseURL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});
let isRefreshing = false;
let failedQueue = [];
function processQueue(error) {
    failedQueue.forEach((p) => {
        if (error)
            p.reject(error);
        else
            p.resolve();
    });
    failedQueue = [];
}
api.interceptors.response.use((response) => response, async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 &&
        !originalRequest._retry &&
        !originalRequest.url?.includes('/auth/login') &&
        !originalRequest.url?.includes('/auth/refresh') &&
        !originalRequest.url?.includes('/auth/me')) {
        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({
                    resolve: () => resolve(api(originalRequest)),
                    reject,
                });
            });
        }
        originalRequest._retry = true;
        isRefreshing = true;
        try {
            await api.post('/auth/refresh');
            processQueue(null);
            return api(originalRequest);
        }
        catch (refreshError) {
            processQueue(refreshError);
            return Promise.reject(refreshError);
        }
        finally {
            isRefreshing = false;
        }
    }
    return Promise.reject(error);
});
export function getApiError(err) {
    if (axios.isAxiosError(err)) {
        return err.response?.data?.error || err.message || 'Something went wrong';
    }
    return err instanceof Error ? err.message : 'Something went wrong';
}
export async function uploadAdminFile(file) {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
}
