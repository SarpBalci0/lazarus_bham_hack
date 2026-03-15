import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8001' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

// Plans + Challenges
export const getPlan = (planId) => api.get(`/plans/${planId}`);
export const getChallenge = (challengeId) => api.get(`/challenges/${challengeId}`);

// Chat
export const sendChat = (data) => api.post('/chat', data);

// Submissions
export const submitCode = (data) => api.post('/submissions', data);

// Progress
export const getProgress = (userId) => api.get(`/progress/${userId}`);

export default api;
