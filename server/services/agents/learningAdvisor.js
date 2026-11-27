import openrouterService from '../gemini.js';
import { PROMPTS } from '../../utils/prompts.js';

class LearningAdvisorAgent {
    constructor() {
        this.name = 'Learning Advisor';
        this.description = 'Recommends learning paths and resources';
    }

    async recommend(profile, skillGaps = []) {
        try {
            const gapText = skillGaps?.length
                ? `- Priority Skill Gaps: ${skillGaps.map((g) => (typeof g === 'string' ? g : g.skill)).join(', ')}`
                : '';

            const prompt = `Create a personalized learning path with 5 real, reputable course recommendations based on this career profile:

Profile:
- Current Role: ${profile.currentRole || 'Software Engineer'}
- Target Role: ${profile.targetRole || 'Senior Software Engineer'}
- Skills: ${profile.skills?.map((s) => `${s.name} (${s.level}%)`).join(', ') || 'General engineering'}
- Experience: ${profile.yearsOfExperience || 0} years
${gapText}

Use real, complete HTTPS URLs from reputable platforms (Coursera, Udemy, freeCodeCamp, Frontend Masters, MIT OCW, AWS Skill Builder, or official documentation).

Respond ONLY with valid JSON matching this exact structure:
{
  "recommendedCourses": [
    {
      "title": "Course Name",
      "platform": "Coursera",
      "url": "https://www.coursera.org/learn/example",
      "duration": "24 hours",
      "level": "Intermediate",
      "description": "Concise 1-sentence outcome."
    }
  ],
  "learningPriorities": ["Priority 1", "Priority 2", "Priority 3", "Priority 4"],
  "estimatedTimeframe": "8-12 weeks at 6 hrs/week",
  "dailyHabits": ["Habit 1", "Habit 2", "Habit 3", "Habit 4"]
}`;

            const result = await openrouterService.generateJSON(prompt, PROMPTS.LEARNING_ADVISOR.system);
            return {
                success: true,
                agent: this.name,
                data: result
            };
        } catch (error) {
            console.error('Learning Advisor Error:', error);
            return {
                success: false,
                agent: this.name,
                error: error.message
            };
        }
    }
}

export default new LearningAdvisorAgent();
