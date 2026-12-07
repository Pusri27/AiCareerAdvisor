import { useState, useEffect } from 'react';
import {
    GraduationCap,
    BookOpen,
    ExternalLink,
    Sparkles,
    CheckCircle,
    Trophy,
    Zap,
    AlertCircle,
    RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useAgent } from '../hooks/useAgent';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function LearningPath() {
    const { user } = useAuth();
    const { getLearningPath } = useAgent();
    const storageKey = `careerai_learning_${user?._id || user?.id || 'guest'}`;
    const [learningData, setLearningData] = useState(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });
    const [error, setError] = useState('');
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved) setLearningData(JSON.parse(saved));
        } catch {
            // ignore
        }
    }, [storageKey]);

    const handleGenerate = async () => {
        setGenerating(true);
        setError('');
        try {
            const result = await getLearningPath();
            if (result?.success && result?.data) {
                setLearningData(result.data);
                try {
                    localStorage.setItem(storageKey, JSON.stringify(result.data));
                } catch {
                    // ignore
                }
                toast.success('Learning plan generated');
            } else {
                const msg = result?.error || 'Could not build learning plan right now. Please try again.';
                setError(msg);
                toast.error(msg);
            }
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to generate learning plan. Please retry.';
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
                            <p className="caption mb-1 text-[var(--color-primary)]">Skill Development</p>
                            <h1 className="heading-2 mb-1">Learning Plan</h1>
                            <p className="body">Curated courses, focus areas, and weekly habits tailored to your goals.</p>
                        </div>
                        {learningData && (
                            <Button variant="secondary" size="sm" onClick={handleGenerate} loading={generating} icon={RefreshCw}>
                                Regenerate Plan
                            </Button>
                        )}
                    </div>

                    {error && (
                        <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-[var(--color-error-light)] border border-[var(--color-error)]/30">
                            <AlertCircle className="w-5 h-5 text-[var(--color-error)] shrink-0 mt-0.5" />
                            <p className="text-sm text-[var(--color-error)] font-medium">{error}</p>
                        </div>
                    )}

                    {!learningData ? (
                        <Card className="text-center py-14 border-dashed border-2">
                            <div className="w-14 h-14 bg-[var(--color-primary-lighter)] rounded-2xl flex items-center justify-center mx-auto mb-5">
                                <GraduationCap className="w-7 h-7 text-[var(--color-primary)]" />
                            </div>
                            <h2 className="heading-3 mb-2">Build Your Personalized Curriculum</h2>
                            <p className="body mb-7 max-w-md mx-auto">
                                Generate a structured sequence of courses, priorities, and study habits based on your current skill gaps.
                            </p>
                            <Button onClick={handleGenerate} loading={generating} icon={Sparkles} size="lg">
                                {generating ? 'Building Curriculum...' : 'Generate Learning Plan'}
                            </Button>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {/* Summary Banner */}
                            <div className="p-6 rounded-2xl bg-[var(--color-secondary)] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                                        <Trophy className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="heading-3 !text-white">Your Personalized Learning Plan</h2>
                                        <p className="text-sm text-white/90">
                                            Estimated timeframe: <strong className="text-white">{learningData.estimatedTimeframe || '8–12 weeks'}</strong>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Priorities */}
                            {learningData.learningPriorities?.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <Zap className="w-5 h-5 text-[var(--color-primary)]" />
                                            <CardTitle>Top Focus Areas</CardTitle>
                                        </div>
                                        <CardDescription>Prioritize these areas for the highest career leverage</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-2.5">
                                        {learningData.learningPriorities.map((priority, i) => (
                                            <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)]">
                                                <span className="w-6 h-6 rounded-full bg-[var(--color-primary-lighter)] text-[var(--color-primary-dark)] flex items-center justify-center text-xs font-bold shrink-0">
                                                    {i + 1}
                                                </span>
                                                <p className="text-sm font-medium text-[var(--color-text-primary)]">{priority}</p>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Recommended Courses */}
                            {learningData.recommendedCourses?.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <GraduationCap className="w-5 h-5 text-[var(--color-secondary)]" />
                                            <CardTitle>Recommended Courses</CardTitle>
                                        </div>
                                        <CardDescription>{learningData.recommendedCourses.length} curated resources</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-3.5">
                                        {learningData.recommendedCourses.map((course, i) => (
                                            <div key={i} className="p-4 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-2 mb-1.5">
                                                            <BookOpen className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                                                            <h4 className="font-semibold text-[var(--color-text-primary)]">{course.title}</h4>
                                                        </div>
                                                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-tertiary)] mb-2">
                                                            <span className="font-semibold text-[var(--color-text-secondary)]">{course.platform}</span>
                                                            <span>·</span>
                                                            <span>{course.duration}</span>
                                                            {course.level && (
                                                                <span className="badge badge-primary">{course.level}</span>
                                                            )}
                                                        </div>
                                                        <p className="body-small">{course.description}</p>
                                                    </div>
                                                    {course.url && (
                                                        <a
                                                            href={course.url.startsWith('http') ? course.url : `https://${course.url}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] border border-[var(--color-border-primary)] transition-colors"
                                                        >
                                                            <span>Open Course</span>
                                                            <ExternalLink className="w-3.5 h-3.5" />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Weekly Habits */}
                            {learningData.dailyHabits?.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-[var(--color-success)]" />
                                            <CardTitle>Study Habits for Consistency</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="grid sm:grid-cols-2 gap-3">
                                        {learningData.dailyHabits.map((habit, i) => (
                                            <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)]">
                                                <span className="w-6 h-6 rounded-full bg-[var(--color-success-light)] text-[var(--color-success)] flex items-center justify-center text-xs font-bold shrink-0">
                                                    {i + 1}
                                                </span>
                                                <span className="text-sm text-[var(--color-text-primary)]">{habit}</span>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
