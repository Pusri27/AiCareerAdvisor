import api from './api';

// Progress & Analytics
export const progressAPI = {
    // Goals
    getGoals: (status = 'active') => api.get(`/progress/goals`, { params: { status } }),
    createGoal: (data) => api.post('/progress/goals', data),
    updateGoal: (id, data) => api.put(`/progress/goals/${id}`, data),
    deleteGoal: (id) => api.delete(`/progress/goals/${id}`),
    updateMilestone: (goalId, milestoneId, completed) =>
        api.put(`/progress/goals/${goalId}/milestones/${milestoneId}`, { completed }),

    // Skill History - Fixed parameter format
    getSkillHistory: (days = 30) => api.get(`/progress/skill-history?days=${days}`),

    // Analytics
    getAnalytics: () => api.get('/progress/analytics')
};

export default progressAPI;
