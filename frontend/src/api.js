import axios from 'axios';

const API_BASE = 'http://localhost:5000/api'; // Update if backend uses different port

export const api = axios.create({
  baseURL: API_BASE,
});

// Example calls
export const getQuizzes = () => api.get('/quizzes');
export const createQuiz = (data) => api.post('/quizzes', data);
export const getQuizById = (id) => api.get(`/quizzes/${id}`);
export const submitResult = (id, data) => api.post(`/results/${id}`, data);
