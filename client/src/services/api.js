import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle expired session 401s without wiping out Login/Register form errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const requestUrl = error.config?.url || '';
        const isAuthEndpoint = requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register') || requestUrl.includes('/auth/demo');
        const isOnAuthPage = window.location.pathname === '/login' || window.location.pathname === '/register';

        if (error.response?.status === 401 && !isAuthEndpoint && !isOnAuthPage) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    demoLogin: () => api.post('/auth/demo'),
    getProfile: () => api.get('/auth/profile'),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data)
};

// Profile API
export const profileAPI = {
    get: () => api.get('/profile'),
    update: (data) => api.put('/profile', data),
    updateSkills: (skills) => api.put('/profile/skills', { skills }),
    getSkillHistory: () => api.get('/profile/skill-history')
};

// Agent API
export const agentAPI = {
    analyzeSkills: (skills) => api.post('/agent/analyze-skills', { skills }),
    getCareerAdvice: (question = '') => api.post('/agent/career-advice', { question }),
    getJobRecommendations: (profile) => api.post('/agent/job-recommendations', { profile }),
    matchJobs: (profile) => api.post('/agent/job-recommendations', { profile }),
    getLearningPath: (skillGaps = []) => api.post('/agent/learning-path', { skillGaps }),
    getFullAnalysis: (profile) => api.post('/agent/full-analysis', { profile }),
    fullAnalysis: () => api.post('/agent/full-analysis'),
    chat: (message, sessionId) => api.post('/agent/chat', { message, sessionId }),
    getChatSessions: () => api.get('/agent/chat/sessions'),
    getChatSession: (id) => api.get(`/agent/chat/sessions/${id}`)
};

// Progress API
export const progressAPI = {
    getGoals: () => api.get('/progress/goals'),
    createGoal: (data) => api.post('/progress/goals', data),
    updateGoal: (id, data) => api.put(`/progress/goals/${id}`, data),
    deleteGoal: (id) => api.delete(`/progress/goals/${id}`),
    getSkillHistory: (days) => api.get(`/progress/skill-history?days=${days}`)
};

// Applications API
export const applicationsAPI = {
    getAll: () => api.get('/applications'),
    create: (data) => api.post('/applications', data),
    update: (id, data) => api.put(`/applications/${id}`, data),
    delete: (id) => api.delete(`/applications/${id}`)
};

// Jobs API
export const jobsAPI = {
    search: (params) => api.get('/jobs/search', { params }),
    getDetails: (id) => api.get(`/jobs/${id}`)
};

export default api;
