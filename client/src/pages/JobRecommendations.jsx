import { useState, useEffect } from 'react';
import {
    Briefcase,
    MapPin,
    DollarSign,
    ExternalLink,
    Search,
    Sparkles,
    Building,
    Star,
    Check,
    TrendingUp,
    BookmarkPlus,
    AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAgent } from '../hooks/useAgent';
import { useRefresh } from '../context/RefreshContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { jobsAPI } from '../services/api';
import applicationsAPI from '../services/applications.api';

export default function JobRecommendations() {
    const { matchJobs } = useAgent();
    const { triggerRefresh } = useRefresh();

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);

    const [aiJobs, setAiJobs] = useState([]);
    const [analysis, setAnalysis] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [aiError, setAiError] = useState('');
    const [savedIds, setSavedIds] = useState({});

    const handleManualSearch = async () => {
        if (!searchQuery.trim()) return;
        setSearching(true);
        try {
            const response = await jobsAPI.search({ query: searchQuery.trim(), limit: 10 });
            setSearchResults(response.data.data || []);
        } catch (error) {
            console.error('Search failed:', error);
            toast.error('Job search failed. Please retry.');
            setSearchResults([]);
        } finally {
            setSearching(false);
        }
    };

    const handleAIRecommendations = async () => {
        setAnalyzing(true);
        setAiError('');
        try {
            const result = await matchJobs();
            if (result?.success) {
                setAiJobs(result.jobs || []);
                setAnalysis(result.analysis);
                toast.success('Profile fit ranking complete');
            } else {
                const msg = result?.error || 'Could not rank jobs right now. Please try again.';
                setAiError(msg);
                toast.error(msg);
            }
        } catch (error) {
            const msg = error.response?.data?.message || 'AI matching timed out or failed. Please retry.';
            setAiError(msg);
            toast.error(msg);
        } finally {
            setAnalyzing(false);
        }
    };

    const handleSaveToTracker = async (job) => {
        if (savedIds[job.job_id]) return;
        const locationLabel = [job.job_city, job.job_country].filter(Boolean).join(', ') || 'Remote';
        try {
            await applicationsAPI.create({
                jobTitle: job.job_title,
                company: job.employer_name,
                location: locationLabel,
                status: 'saved',
                jobUrl: job.job_apply_link
            });
            setSavedIds((prev) => ({ ...prev, [job.job_id]: true }));
            triggerRefresh('applications');
            toast.success('Saved to Application Tracker');
        } catch (error) {
            toast.error('Failed to save application');
        }
    };

    useEffect(() => {
        const fetchLatestJobs = async () => {
            setSearching(true);
            try {
                const response = await jobsAPI.search({ query: 'developer', limit: 8 });
                setSearchResults(response.data.data || []);
            } catch (error) {
                console.error('Failed to load latest jobs:', error);
            } finally {
                setSearching(false);
            }
        };

        fetchLatestJobs();
    }, []);

    const getMatchDetails = (jobIndex) => {
        if (!analysis?.rankedJobs) return null;
        return analysis.rankedJobs.find((r) => r.jobIndex === jobIndex) || null;
    };

    const JobCard = ({ job, matchDetails = null, showAIBadge = false }) => {
        const locationLabel = [job.job_city, job.job_country].filter(Boolean).join(', ') || 'Remote';
        const isSaved = Boolean(savedIds[job.job_id]);

        return (
            <div className="card p-5 md:p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] flex items-center justify-center overflow-hidden shrink-0">
                        {job.employer_logo ? (
                            <img
                                src={job.employer_logo}
                                alt={job.employer_name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        ) : (
                            <Building className="w-5 h-5 text-[var(--color-text-tertiary)]" />
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                            <div className="min-w-0">
                                <h3 className="heading-4 truncate">{job.job_title}</h3>
                                <p className="body-small font-medium text-[var(--color-text-tertiary)]">
                                    {job.employer_name}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                {showAIBadge && (
                                    <span className="badge badge-primary">
                                        <Sparkles className="w-3 h-3" />
                                        Fit Ranked
                                    </span>
                                )}
                                {matchDetails?.matchScore !== undefined && (
                                    <span className="badge badge-success">
                                        <Star className="w-3 h-3 fill-current" />
                                        {matchDetails.matchScore}% Match
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--color-text-secondary)] mb-3">
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[var(--color-text-tertiary)]" />
                                {locationLabel}
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <Briefcase className="w-3.5 h-3.5 text-[var(--color-text-tertiary)]" />
                                {job.job_employment_type || 'Full-time'}
                            </span>
                            {(job.job_min_salary || job.job_max_salary) && (
                                <span className="inline-flex items-center gap-1">
                                    <DollarSign className="w-3.5 h-3.5 text-[var(--color-text-tertiary)]" />
                                    ${job.job_min_salary?.toLocaleString() || '?'} - ${job.job_max_salary?.toLocaleString() || '?'}
                                </span>
                            )}
                            {job.job_is_remote && <span className="badge badge-success">Remote</span>}
                        </div>

                        <p className="body-small line-clamp-2 mb-3.5">{job.job_description}</p>

                        {matchDetails?.matchReasons?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3.5">
                                {matchDetails.matchReasons.slice(0, 3).map((reason, i) => (
                                    <span key={i} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[var(--color-success-light)] text-[var(--color-success)] font-medium">
                                        <Check className="w-3 h-3 shrink-0" />
                                        {reason}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[var(--color-border-secondary)]">
                            <span className="text-xs text-[var(--color-text-tertiary)]">
                                Source: {job.job_publisher || 'Job Board'}
                            </span>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => handleSaveToTracker(job)}
                                    disabled={isSaved}
                                    icon={isSaved ? Check : BookmarkPlus}
                                >
                                    {isSaved ? 'Saved' : 'Track Role'}
                                </Button>
                                {job.job_apply_link && (
                                    <a href={job.job_apply_link} target="_blank" rel="noopener noreferrer">
                                        <Button size="sm" icon={ExternalLink} iconPosition="right">
                                            Apply
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-8">
                        <p className="caption mb-1 text-[var(--color-primary)]">Role Discovery</p>
                        <h1 className="heading-2 mb-1">Job Matches</h1>
                        <p className="body">Search live openings or rank roles by fit against your skill profile.</p>
                    </div>

                    {/* Section 1: AI Profile Fit Ranking */}
                    <section className="mb-12">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                            <div>
                                <h2 className="heading-3 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
                                    Profile-Matched Openings
                                </h2>
                                <p className="body-small mt-0.5">Live listings scored against your target role and skills</p>
                            </div>
                            <Button
                                onClick={handleAIRecommendations}
                                loading={analyzing}
                                icon={TrendingUp}
                                className="shrink-0"
                            >
                                {analyzing ? 'Matching...' : 'Match to My Profile'}
                            </Button>
                        </div>

                        {aiError && (
                            <div role="alert" className="flex items-start gap-3 p-4 mb-5 rounded-xl bg-[var(--color-error-light)] border border-[var(--color-error)]/30">
                                <AlertCircle className="w-5 h-5 text-[var(--color-error)] shrink-0 mt-0.5" />
                                <p className="text-sm text-[var(--color-error)] font-medium">{aiError}</p>
                            </div>
                        )}

                        {analysis && (
                            <div className="p-5 mb-5 rounded-2xl bg-[var(--color-secondary-lighter)] border border-[var(--color-secondary)]/25">
                                <h3 className="heading-4 mb-1.5">Market Fit Summary</h3>
                                <p className="body text-[var(--color-text-primary)] mb-3">{analysis.overallMarketFit}</p>
                                {analysis.skillsInDemand?.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-xs font-semibold text-[var(--color-text-secondary)]">In-demand skills:</span>
                                        {analysis.skillsInDemand.map((skill, i) => (
                                            <span key={i} className="px-2.5 py-1 bg-white rounded-md text-xs font-medium text-[var(--color-text-primary)] border border-[var(--color-border-primary)]">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {aiJobs.length > 0 ? (
                            <div className="space-y-4">
                                {aiJobs
                                    .map((job, originalIndex) => ({
                                        job,
                                        matchDetails: getMatchDetails(originalIndex),
                                        originalIndex,
                                    }))
                                    .sort((a, b) => (b.matchDetails?.matchScore ?? -1) - (a.matchDetails?.matchScore ?? -1))
                                    .map(({ job, matchDetails, originalIndex }) => (
                                        <JobCard
                                            key={job.job_id || originalIndex}
                                            job={job}
                                            matchDetails={matchDetails}
                                            showAIBadge
                                        />
                                    ))}
                            </div>
                        ) : analyzing ? (
                            <div className="card p-10 text-center">
                                <div className="loader w-8 h-8 mx-auto mb-3" />
                                <p className="body">Scoring live openings against your profile...</p>
                            </div>
                        ) : (
                            <div className="card p-8 text-center border-dashed border-2">
                                <p className="body mb-4">Click <strong>Match to My Profile</strong> to score and rank live openings for your target role.</p>
                                <Button onClick={handleAIRecommendations} icon={Sparkles} size="sm">
                                    Analyze & Match
                                </Button>
                            </div>
                        )}
                    </section>

                    {/* Section 2: Manual Job Search */}
                    <section>
                        <div className="mb-4">
                            <h2 className="heading-3 flex items-center gap-2">
                                <Search className="w-5 h-5 text-[var(--color-secondary)]" />
                                Browse Live Listings
                            </h2>
                            <p className="body-small mt-0.5">Filter openings by role title, stack, or keywords</p>
                        </div>

                        <div className="card p-3.5 mb-5 flex flex-col sm:flex-row gap-3">
                            <div className="flex-1">
                                <Input
                                    placeholder="e.g. Frontend, Node.js, Product Manager..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleManualSearch()}
                                    icon={Search}
                                />
                            </div>
                            <Button onClick={handleManualSearch} loading={searching} icon={Search} className="shrink-0">
                                Search
                            </Button>
                        </div>

                        {searching ? (
                            <div className="card p-10 text-center">
                                <div className="loader w-8 h-8 mx-auto mb-3" />
                                <p className="body">Fetching live openings...</p>
                            </div>
                        ) : searchResults.length > 0 ? (
                            <div className="space-y-4">
                                {searchResults.map((job, index) => (
                                    <JobCard key={job.job_id || index} job={job} />
                                ))}
                            </div>
                        ) : (
                            <div className="card p-10 text-center">
                                <p className="body">No matching roles found. Try broader keywords.</p>
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
