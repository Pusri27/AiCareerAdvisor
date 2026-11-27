import api from './api';

export const progressAPI = {
    getGoals: (status = 'active') => api.get('/progress/goals', { params: { status } }),
    createGoal: (data) => api.post('/progress/goals', data),
    updateGoal: (id, data) => api.put(`/progress/goals/${id}`, data),
    deleteGoal: (id) => api.delete(`/progress/goals/${id}`),
    completeMilestone: (goalId, index) => api.post(`/progress/goals/${goalId}/milestones/${index}`),
    updateMilestone: (goalId, index) => api.post(`/progress/goals/${goalId}/milestones/${index}`),
    getSkillHistory: (days = 30) => api.get(`/progress/skill-history?days=${days}`),
    getAnalytics: () => api.get('/progress/analytics')
};

export default progressAPI;
