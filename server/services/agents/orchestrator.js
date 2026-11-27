import skillAnalyzer from './skillAnalyzer.js';
import careerAdvisor from './careerAdvisor.js';
import jobMatcher from './jobMatcher.js';
import learningAdvisor from './learningAdvisor.js';
import openrouterService from '../gemini.js';
import { PROMPTS } from '../../utils/prompts.js';

class AgentOrchestrator {
    constructor() {
        this.agents = {
            skillAnalyzer,
            careerAdvisor,
            jobMatcher,
            learningAdvisor
        };
    }

    async runSkillAnalysis(profile) {
        return await this.agents.skillAnalyzer.analyze(profile);
    }

    async runCareerAdvice(profile, question = '') {
        return await this.agents.careerAdvisor.advise(profile, question);
    }

    async runJobMatching(profile, jobs) {
        return await this.agents.jobMatcher.matchJobs(profile, jobs.slice(0, 6));
    }

    async runLearningRecommendation(profile, skillGaps = []) {
        return await this.agents.learningAdvisor.recommend(profile, skillGaps);
    }

    // Run focused dashboard analysis without exhausting free-tier concurrency limits
    async runFullAnalysis(profile, jobs = []) {
        const skillAnalysis = await this.runSkillAnalysis(profile);
        const careerAdvice = await this.runCareerAdvice(profile);

        return {
            skillAnalysis,
            careerAdvice,
            timestamp: new Date().toISOString()
        };
    }

    // General chat with persistent career context across EVERY turn
    async chat(profile, messages) {
        try {
            const systemContext = profile
                ? `${PROMPTS.GENERAL_CHAT.system}\n\n${PROMPTS.GENERAL_CHAT.context(profile)}`
                : PROMPTS.GENERAL_CHAT.system;

            const recentMessages = messages.slice(-16).map((m) => ({
                role: m.role,
                content: m.content,
            }));

            const chatMessages = [
                { role: 'system', content: systemContext },
                ...recentMessages,
            ];

            const response = await openrouterService.chat(chatMessages);

            return {
                success: true,
                response
            };
        } catch (error) {
            console.error('Chat Error:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

export default new AgentOrchestrator();
