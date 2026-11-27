// Skill level color utilities (AA-compliant warm editorial tones)
export const getSkillLevelColor = (level) => {
    if (level <= 25) return 'text-[#B93A2B]';
    if (level <= 50) return 'text-[#9A5D10]';
    if (level <= 75) return 'text-[#2D5F7C]';
    return 'text-[#2F6F58]';
};

export const getSkillLevelBadge = (level) => {
    if (level <= 25) return { text: 'Beginner', color: 'bg-[#B93A2B]' };
    if (level <= 50) return { text: 'Intermediate', color: 'bg-[#9A5D10]' };
    if (level <= 75) return { text: 'Advanced', color: 'bg-[#2D5F7C]' };
    return { text: 'Expert', color: 'bg-[#2F6F58]' };
};

// Goal deadline utilities
export const getDaysUntilDeadline = (deadline) => {
    const days = Math.ceil(
        (new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24)
    );
    return days;
};

export const getDeadlineStatus = (days) => {
    if (days < 0) return { text: 'Overdue', color: 'bg-[#B93A2B]', urgent: true };
    if (days <= 7) return { text: `${days}d left`, color: 'bg-[#B93A2B]', urgent: true };
    if (days <= 30) return { text: `${days}d left`, color: 'bg-[#9A5D10]', urgent: false };
    return { text: `${days}d left`, color: 'bg-[#6F6B64]', urgent: false };
};

// Format date utilities
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

export const formatRelativeTime = (date) => {
    const days = getDaysUntilDeadline(date);
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    if (days === -1) return 'Yesterday';
    if (days < 0) return `${Math.abs(days)} days ago`;
    return `in ${days} days`;
};
