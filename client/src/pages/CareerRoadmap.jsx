import { useState, useEffect } from 'react';
import { Compass, Target, Sparkles, CheckCircle, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useAgent } from '../hooks/useAgent';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function CareerRoadmap() {
    const { user, profile } = useAuth();
    const { getCareerAdvice } = useAgent();
    const storageKey = `careerai_roadmap_${user?._id || user?.id || 'guest'}`;
    const checksKey = `careerai_roadmap_checks_${user?._id || user?.id || 'guest'}`;
    const [roadmap, setRoadmap] = useState(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });
    const [completedSteps, setCompletedSteps] = useState(() => {
        try {
            const saved = localStorage.getItem(checksKey);
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });
    const [error, setError] = useState('');
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved) setRoadmap(JSON.parse(saved));
            const savedChecks = localStorage.getItem(checksKey);
            if (savedChecks) setCompletedSteps(JSON.parse(savedChecks));
        } catch {
            // ignore storage errors
        }
    }, [storageKey, checksKey]);

    const toggleMilestone = (key) => {
        setCompletedSteps((prev) => {
            const next = { ...prev, [key]: !prev[key] };
            try {
                localStorage.setItem(checksKey, JSON.stringify(next));
            } catch {
                // ignore storage errors
            }
            return next;
        });
    };

    const handleGenerate = async () => {
        setGenerating(true);
        setError('');
        try {
            const result = await getCareerAdvice();
            if (result?.success && result?.data) {
                setRoadmap(result.data);
                setCompletedSteps({});
                try {
                    localStorage.setItem(storageKey, JSON.stringify(result.data));
                    localStorage.removeItem(checksKey);
                } catch {
                    // ignore storage errors
                }
                toast.success('Career roadmap generated');
            } else {
                const msg = result?.error || 'Could not generate roadmap right now. Please try again.';
                setError(msg);
                toast.error(msg);
            }
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to generate roadmap. Please retry.';
            setError(msg);
            toast.error(msg);
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />
            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="caption mb-1 text-[var(--color-primary)]">Role Transition</p>
                            <h1 className="heading-2 mb-1">Career Roadmap</h1>
                            <p className="body">
                                Strategic progression from <strong className="text-[var(--color-text-primary)]">{profile?.currentRole || 'your current role'}</strong> to <strong className="text-[var(--color-text-primary)]">{profile?.targetRole || 'your target role'}</strong>.
                            </p>
                        </div>
                        {roadmap && (
                            <Button variant="secondary" size="sm" onClick={handleGenerate} loading={generating} icon={RefreshCw}>
                                Regenerate
                            </Button>
                        )}
                    </div>

                    {error && (
                        <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-[var(--color-error-light)] border border-[var(--color-error)]/30">
                            <AlertCircle className="w-5 h-5 text-[var(--color-error)] shrink-0 mt-0.5" />
                            <p className="text-sm text-[var(--color-error)] font-medium">{error}</p>
                        </div>
                    )}

                    {!roadmap ? (
                        <Card className="text-center py-14 border-dashed border-2">
                            <div className="w-14 h-14 bg-[var(--color-primary-lighter)] rounded-2xl flex items-center justify-center mx-auto mb-5">
                                <Compass className="w-7 h-7 text-[var(--color-primary)]" />
                            </div>
                            <h2 className="heading-3 mb-2">Generate Your Career Roadmap</h2>
                            <p className="body mb-7 max-w-md mx-auto">
                                Get phased milestones, required competencies, and immediate high-leverage actions calibrated to your profile.
                            </p>
                            <Button onClick={handleGenerate} loading={generating} icon={Sparkles} size="lg">
                                {generating ? 'Building Roadmap...' : 'Generate Roadmap'}
                            </Button>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {roadmap.careerPaths?.map((path, i) => (
                                <Card key={i} className="p-0 overflow-hidden">
                                    <div className="p-6 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-primary)]">
                                        <div className="flex items-start gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-lighter)] flex items-center justify-center shrink-0">
                                                <Target className="w-5 h-5 text-[var(--color-primary)]" />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="heading-3 mb-1.5">{path.title}</h3>
                                                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-tertiary)]">
                                                    <span className="inline-flex items-center gap-1.5 font-medium">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {path.timeline}
                                                    </span>
                                                    <span className="badge badge-success">{path.fitScore}% Fit</span>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="body mt-4">{path.description}</p>
                                    </div>

                                    <div className="p-6 grid md:grid-cols-2 gap-8 bg-[var(--color-bg-primary)]/45">
                                        <div>
                                            <h4 className="heading-4 mb-4">Key Milestones</h4>
                                            <ol className="space-y-3">
                                                {path.steps?.map((step, j) => {
                                                    const stepKey = `${i}-${j}`;
                                                    const isDone = Boolean(completedSteps[stepKey]);
                                                    return (
                                                        <li key={j} className="flex items-start gap-2.5">
                                                            <input
                                                                type="checkbox"
                                                                checked={isDone}
                                                                onChange={() => toggleMilestone(stepKey)}
                                                                aria-label={`Mark milestone complete: ${step}`}
                                                                className="mt-1 w-4 h-4 rounded accent-[var(--color-primary)] cursor-pointer shrink-0"
                                                            />
                                                            <p className={`body-small cursor-pointer ${isDone ? 'line-through text-[var(--color-text-tertiary)]' : 'text-[var(--color-text-primary)]'}`} onClick={() => toggleMilestone(stepKey)}>
                                                                {step}
                                                            </p>
                                                        </li>
                                                    );
                                                })}
                                            </ol>
                                        </div>

                                        <div>
                                            <h4 className="heading-4 mb-4">Required Skills</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {path.requiredSkills?.map((skill, j) => (
                                                    <span
                                                        key={j}
                                                        className="px-3 py-1.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] rounded-lg text-xs font-medium text-[var(--color-text-primary)]"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}

                            {roadmap.immediateActions?.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <Target className="w-5 h-5 text-[var(--color-primary)]" />
                                            <CardTitle>Immediate Actions</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {roadmap.immediateActions.map((action, i) => (
                                            <div key={i} className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-4 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                                                <div className="flex items-start gap-3">
                                                    <CheckCircle className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" />
                                                    <div>
                                                        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{action.action}</p>
                                                        <p className="body-small mt-0.5">{action.reason}</p>
                                                    </div>
                                                </div>
                                                <span className="badge badge-warning shrink-0 self-start">{action.deadline}</span>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {roadmap.industryInsights && (
                                <div className="p-6 rounded-2xl bg-[var(--color-secondary-lighter)] border border-[var(--color-secondary)]/25">
                                    <div className="flex items-start gap-3.5">
                                        <Sparkles className="w-5 h-5 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="heading-4 mb-1.5">Market & Industry Insights</h3>
                                            <p className="body text-[var(--color-text-primary)]">{roadmap.industryInsights}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
