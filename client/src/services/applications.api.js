import api from './api';

export const applicationsAPI = {
    // Get all applications
    getAll: (params = {}) => {
        const { status, sortBy, order } = params;
        const queryParams = new URLSearchParams();
        if (status) queryParams.append('status', status);
        if (sortBy) queryParams.append('sortBy', sortBy);
        if (order) queryParams.append('order', order);

        const query = queryParams.toString();
        return api.get(`/applications${query ? `?${query}` : ''}`);
    },
    getById: (id) => api.get(`/applications/${id}`),
    create: (applicationData) => api.post('/applications', applicationData),
    update: (id, applicationData) => api.put(`/applications/${id}`, applicationData),
    delete: (id) => api.delete(`/applications/${id}`),

    // Update status
    updateStatus: (id, status) => api.put(`/applications/${id}/status`, { status }),

    // Add interview
    addInterview: (id, interviewData) => api.post(`/applications/${id}/interviews`, interviewData),

    // Add reminder
    addReminder: (id, reminderData) => api.post(`/applications/${id}/reminders`, reminderData),

    // Get statistics
    getStats: () => api.get('/applications/stats/summary')
};

export default applicationsAPI;
