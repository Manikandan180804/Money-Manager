import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const transactionApi = {
    getAll: (params) => api.get('/transactions', { params }),
    create: (data) => api.post('/transactions', data),
    update: (id, data) => api.put(`/transactions/${id}`, data),
    delete: (id) => api.delete(`/transactions/${id}`),
    getSummary: () => api.get('/transactions/summary'),
};

export const accountApi = {
    getAll: () => api.get('/accounts'),
    create: (data) => api.post('/accounts', data),
};

export default api;
