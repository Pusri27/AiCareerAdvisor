import axios from 'axios';

const HTML_ENTITIES = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&mdash;': '—',
    '&ndash;': '–',
    '&bull;': '•',
};

function decodeEntities(text) {
    if (!text) return '';
    return text
        .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp|mdash|ndash|bull);/gi, (m) => HTML_ENTITIES[m.toLowerCase()] || m)
        .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

class JobSearchService {
    constructor() {
        this.baseURL = 'https://www.arbeitnow.com/api/job-board-api';
    }

    async searchJobs(options = {}) {
        try {
            const query = typeof options === 'string' ? options : (options.query || '');
            const limit = Number(options.limit) || 10;
            const remoteOnly = Boolean(options.remoteOnly);

            const response = await axios.get(this.baseURL, {
                timeout: 10000,
                headers: { Accept: 'application/json' }
            });

            if (!response.data || !Array.isArray(response.data.data)) {
                return [];
            }

            let jobs = response.data.data;

            if (remoteOnly) {
                const remoteJobs = jobs.filter((job) => job.remote === true);
                if (remoteJobs.length > 0) jobs = remoteJobs;
            }

            if (query && query.trim()) {
                const rawQuery = query.trim().toLowerCase();
                const keywords = rawQuery
                    .split(/[\s,/.-]+/)
                    .filter((word) => word.length >= 2);

                const scored = jobs
                    .map((job) => {
                        const title = (job.title || '').toLowerCase();
                        const tags = (job.tags || []).join(' ').toLowerCase();
                        const desc = (job.description || '').toLowerCase();
                        let score = 0;

                        if (title.includes(rawQuery)) score += 10;
                        for (const kw of keywords) {
                            if (title.includes(kw)) score += 5;
                            if (tags.includes(kw)) score += 3;
                            if (desc.includes(kw)) score += 1;
                        }
                        return { job, score };
                    })
                    .filter((item) => item.score > 0)
                    .sort((a, b) => b.score - a.score)
                    .map((item) => item.job);

                jobs = scored.length > 0 ? scored : jobs;
            }

            return jobs.slice(0, limit).map((job) => this.transformJob(job));
        } catch (error) {
            console.error('[JobSearch] Error fetching jobs:', error.message);
            return [];
        }
    }

    transformJob(job) {
        const rawLocation = decodeEntities((job.location || '').trim());
        const parts = rawLocation.split(',').map((p) => p.trim()).filter(Boolean);
        const city = parts[0] || (job.remote ? 'Remote' : 'Global');
        const country = parts.length > 1 ? parts[parts.length - 1] : '';

        return {
            job_id: job.slug || job.id || `job-${Date.now()}-${Math.random()}`,
            job_title: decodeEntities(job.title || 'Untitled Position'),
            employer_name: decodeEntities(job.company_name || 'Company'),
            employer_logo: job.company_logo || null,
            job_description: this.cleanDescription(job.description || ''),
            job_city: city,
            job_country: country && country.toLowerCase() !== city.toLowerCase() ? country : '',
            job_employment_type: job.job_types?.[0] || 'Full-time',
            job_is_remote: Boolean(job.remote),
            job_apply_link: job.url || '#',
            job_publisher: 'Arbeitnow',
            job_posted_at: job.created_at || new Date().toISOString(),
            tags: (job.tags || []).map((t) => decodeEntities(t)),
            job_min_salary: null,
            job_max_salary: null,
            _source: 'arbeitnow',
            _raw_location: rawLocation,
        };
    }

    cleanDescription(description) {
        if (!description) return '';
        // Decode entities first (handles double-encoded &lt;div&gt; from Arbeitnow), strip HTML tags, then decode again
        let cleaned = decodeEntities(description)
            .replace(/<[^>]*>/g, ' ');
        cleaned = decodeEntities(cleaned)
            .replace(/<[^>]*>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        if (cleaned.length > 420) {
            cleaned = cleaned.substring(0, 420).trimEnd() + '...';
        }
        return cleaned;
    }

    async getJobDetails(slug) {
        try {
            const allJobs = await this.searchJobs({ query: '', limit: 100 });
            return allJobs.find((j) => j.job_id === slug) || null;
        } catch (error) {
            console.error('[JobSearch] Error fetching job details:', error.message);
            return null;
        }
    }

    async getEstimatedSalary() {
        return null;
    }
}

export default new JobSearchService();
