import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the auth token to headers
api.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            // If you are using JWT, you'd add it here. 
            // The user prompt mentioned saving userId to localStorage but didn't explicitly ask for Bearer token for every request yet, 
            // but usually auth requires it. I'll stick to basic setup and user-specified flow.
            // "On success: Save userId in localStorage" - implied usage for identifying user.
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;
