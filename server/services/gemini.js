import axios from 'axios';

const DEFAULT_FREE_MODELS = [
    'openrouter/free',
    'nvidia/nemotron-3.5-lightning:free',
    'google/gemma-4-26b-a4b-it:free',
    'nvidia/nemotron-3.5-super-vl:free',
    'nvidia/nemotron-3-ultra-550b-a55b:free',
];

const DEPRECATED_MODELS = new Set([
    'nvidia/nemotron-3-super-120b-a12b:free',
    'meta-llama/llama-3.2-3b-instruct:free',
    'google/gemini-2.0-flash-exp:free',
    'deepseek/deepseek-r1:free',
]);

function isAllowedFreeModel(model) {
    if (!model || typeof model !== 'string') return false;
    const trimmed = model.trim();
    if (!trimmed || DEPRECATED_MODELS.has(trimmed)) return false;
    return trimmed === 'openrouter/free' || trimmed.endsWith(':free');
}

function needsReasoningDisable(model) {
    return (
        model === 'openrouter/free' ||
        model.includes('nemotron') ||
        model.includes('reasoning') ||
        model.includes('flint')
    );
}

function extractTextContent(choiceMessage) {
    if (!choiceMessage) return '';
    const { content } = choiceMessage;
    if (typeof content === 'string') return content.trim();
    if (Array.isArray(content)) {
        return content
            .map((part) => (typeof part === 'string' ? part : part?.text || ''))
            .join('')
            .trim();
    }
    return '';
}

function parseJsonWithRepair(rawText) {
    let cleaned = rawText
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/g, '')
        .trim();

    try {
        return JSON.parse(cleaned);
    } catch {
        cleaned = cleaned.replace(/,(\s*[}\]])/g, '$1');
        const match = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
        if (match) {
            const candidate = match[0].replace(/,(\s*[}\]])/g, '$1');
            return JSON.parse(candidate);
        }
        throw new Error('Response did not contain valid JSON');
    }
}

class OpenRouterService {
    constructor() {
        this.baseURL = 'https://openrouter.ai/api/v1';
    }

    get apiKey() {
        return process.env.OPENROUTER_API_KEY;
    }

    get referer() {
        return process.env.FRONTEND_URL || 'https://career.pusriananda.site';
    }

    getCandidateModels(preferredEnvVar) {
        const candidates = [];
        const envChoices = [
            preferredEnvVar ? process.env[preferredEnvVar] : null,
            process.env.OPENROUTER_MODEL,
            ...DEFAULT_FREE_MODELS,
        ];

        for (const candidate of envChoices) {
            if (isAllowedFreeModel(candidate) && !candidates.includes(candidate.trim())) {
                candidates.push(candidate.trim());
            }
        }
        return candidates;
    }

    async requestCompletion({ messages, maxTokens = 1200, temperature = 0.6, preferredEnvVar = null, expectJSON = false }) {
        if (!this.apiKey) {
            throw new Error('OPENROUTER_API_KEY is not configured');
        }

        const models = this.getCandidateModels(preferredEnvVar);
        let lastError = null;

        for (const model of models) {
            try {
                const payload = {
                    model,
                    messages,
                    max_tokens: maxTokens,
                    temperature,
                };

                if (needsReasoningDisable(model)) {
                    payload.reasoning = { effort: 'none' };
                }

                const response = await axios.post(
                    `${this.baseURL}/chat/completions`,
                    payload,
                    {
                        timeout: 22000,
                        headers: {
                            'Authorization': `Bearer ${this.apiKey}`,
                            'Content-Type': 'application/json',
                            'HTTP-Referer': this.referer,
                            'X-Title': 'CareerAI',
                        },
                    }
                );

                const content = extractTextContent(response.data?.choices?.[0]?.message);
                if (!content) {
                    throw new Error(`Empty response from ${model}`);
                }

                if (expectJSON) {
                    return parseJsonWithRepair(content);
                }

                return content;
            } catch (error) {
                const detail = error.response?.data?.error?.message || error.message;
                console.warn(`[OpenRouter] Model ${model} failed (${error.response?.status || 'ERR'}): ${detail}`);
                lastError = error;
            }
        }

        console.error('[OpenRouter] All free models exhausted:', lastError?.response?.data || lastError?.message);
        throw new Error(expectJSON ? 'Failed to generate structured AI response' : 'Failed to generate AI response');
    }

    async generateResponse(prompt, context = '') {
        const messages = [];
        if (context) {
            messages.push({ role: 'system', content: context });
        }
        messages.push({ role: 'user', content: prompt });

        return this.requestCompletion({
            messages,
            maxTokens: 1200,
            temperature: 0.6,
            preferredEnvVar: 'OPENROUTER_MODEL_CHAT',
            expectJSON: false,
        });
    }

    async generateJSON(prompt, context = '') {
        const systemContent = [
            context || 'You are a helpful career intelligence engine.',
            'CRITICAL: Output ONLY a single valid JSON object. No markdown fences, no commentary before or after the JSON.',
        ].join('\n\n');

        return this.requestCompletion({
            messages: [
                { role: 'system', content: systemContent },
                { role: 'user', content: prompt },
            ],
            maxTokens: 1600,
            temperature: 0.35,
            preferredEnvVar: 'OPENROUTER_MODEL_JSON',
            expectJSON: true,
        });
    }

    async chat(messages) {
        const cleanMessages = messages
            .filter((msg) => msg && msg.role && typeof msg.content === 'string' && msg.content.trim())
            .map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

        return this.requestCompletion({
            messages: cleanMessages,
            maxTokens: 1100,
            temperature: 0.65,
            preferredEnvVar: 'OPENROUTER_MODEL_CHAT',
            expectJSON: false,
        });
    }
}

export default new OpenRouterService();
