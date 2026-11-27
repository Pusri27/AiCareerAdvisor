import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Sparkles,
    Target,
    Briefcase,
    BookOpen,
    RefreshCw,
    ArrowRight,
    Zap,
    MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useAgent } from '../hooks/useAgent';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import CareerScore from '../components/dashboard/CareerScore';
import SkillChart from '../components/dashboard/SkillChart';
import RecommendationCard from '../components/dashboard/RecommendationCard';
import ProgressWidget from '../components/dashboard/ProgressWidget';
import ApplicationsWidget from '../components/dashboard/ApplicationsWidget';

export default function Dashboard() {
    const { user, profile, refreshProfile } = useAuth();
    const { runFullAnalysis } = useAgent();
    const [analysis, setAnalysis] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        refreshProfile();
    }, [refreshProfile]);

    const isProfileComplete = Boolean(profile?.currentRole && profile?.targetRole && profile?.skills?.length > 0);

    const handleAnalysis = async () => {
        if (!isProfileComplete) return;

        setAnalyzing(true);
        try {
            const result = await runFullAnalysis();
            if (result?.data?.skillAnalysis?.success) {
                setAnalysis(result.data);
                await refreshProfile();
                toast.success('Career readiness analysis updated');
            } else {
                toast.error(result?.data?.skillAnalysis?.error || 'Could not complete analysis. Please retry.');
            }
        } catch (error) {
            console.error('Analysis failed:', error);
            toast.error('Analysis request failed. Please try again.');
        } finally {
            setAnalyzing(false);
        }
    };

    const quickActions = [
        {
            icon: Target,
            title: 'Skill Diagnostics',
            description: 'Update proficiency levels and identify gaps',
            link: '/assessment'
        },
        {
            icon: Briefcase,
            title: 'Job Matches',
            description: 'Browse live openings ranked for your profile',
            link: '/jobs'
        },
        {
            icon: BookOpen,
            title: 'Learning Plan',
            description: 'Generate a curated curriculum for your target role',
            link: '/learning'
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="container-max">
                    {/* Welcome Header */}
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="caption mb-1 text-[var(--color-primary)]">Career Overview</p>
                            <h1 className="heading-2 mb-1">
                                Welcome back, {user?.name?.split(' ')[0] || 'there'}
                            </h1>
                            <p className="body">
                                Track your readiness score, skill progression, and active application pipeline.
                            </p>
                        </div>
                        {isProfileComplete && (
                            <Button
                                variant="secondary"
                                onClick={handleAnalysis}
                                loading={analyzing}
                                icon={RefreshCw}
                            >
                                {analyzing ? 'Analyzing...' : 'Refresh Analysis'}
                            </Button>
                        )}
                    </div>

                    {/* Profile Incomplete Banner */}
                    {!isProfileComplete && (
                        <div className="card p-5 mb-8 bg-[var(--color-warning-light)] border-[var(--color-warning)]/30">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div className="flex items-center gap-3.5">
                                    <div className="p-2.5 rounded-xl bg-white border border-[var(--color-warning)]/25 shrink-0">
                                        <Zap className="w-5 h-5 text-[var(--color-warning)]" />
                                    </div>
                                    <div>
                                        <h2 className="heading-4 mb-0.5">Complete your career profile</h2>
                                        <p className="body-small">
                                            Add your current role, target role, and key skills to unlock personalized diagnostics.
                                        </p>
                                    </div>
                                </div>
                                <Link to="/assessment" className="shrink-0">
                                    <Button icon={ArrowRight} iconPosition="right">
                                        Complete Profile
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Left 2 Columns */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Readiness Score & Skill Radar */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <Card className="h-full flex flex-col">
                                    <CardHeader>
                                        <CardTitle>Career Readiness</CardTitle>
                                        <CardDescription>Calibrated to your target role</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1 flex flex-col items-center justify-center py-2">
                                        <CareerScore score={profile?.careerScore || 0} />
                                        {isProfileComplete && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="mt-4"
                                                onClick={handleAnalysis}
                                                loading={analyzing}
                                                icon={RefreshCw}
                                            >
                                                {analyzing ? 'Analyzing...' : 'Run Readiness Check'}
                                            </Button>
                                        )}
                                    </CardContent>
                                </Card>

                                <Card className="h-full flex flex-col">
                                    <CardHeader>
                                        <CardTitle>Skill Profile</CardTitle>
                                        <CardDescription>Proficiency across top competencies</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <SkillChart
                                            skills={profile?.skills || []}
                                            key={JSON.stringify(profile?.skills?.map((s) => `${s.name}-${s.level}`))}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Quick Insights Widgets */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ProgressWidget />
                                <ApplicationsWidget />
                            </div>

                            {/* Live Analysis Results */}
                            {analysis?.skillAnalysis?.success && (
                                <Card className="border-[var(--color-primary)]/30">
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
                                            <CardTitle>Latest Readiness Analysis</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-5">
                                        <p className="body text-[var(--color-text-primary)]">
                                            {analysis.skillAnalysis.data?.summary}
                                        </p>

                                        {analysis.skillAnalysis.data?.strengths?.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">Core Strengths</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {analysis.skillAnalysis.data.strengths.map((strength, i) => (
                                                        <span key={i} className="badge badge-success">{strength}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {analysis.skillAnalysis.data?.actionItems?.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-semibold text-[var(--color-text-primary)] mb-2.5">Recommended Actions</h4>
                                                <div className="space-y-2.5">
                                                    {analysis.skillAnalysis.data.actionItems.slice(0, 3).map((item, i) => (
                                                        <div key={i} className="p-3.5 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                                                            <div className="flex items-start gap-3">
                                                                <span className={`badge shrink-0 ${item.impact === 'high' ? 'badge-warning' : 'badge-primary'}`}>
                                                                    {item.impact}
                                                                </span>
                                                                <div className="min-w-0">
                                                                    <p className="text-sm font-medium text-[var(--color-text-primary)] mb-0.5">
                                                                        {item.action}
                                                                    </p>
                                                                    <p className="text-xs text-[var(--color-text-tertiary)]">
                                                                        {item.timeframe}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Career Profile Summary */}
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center justify-between gap-2">
                                        <div>
                                            <CardTitle>Career Profile</CardTitle>
                                            <CardDescription>Current trajectory and preferences</CardDescription>
                                        </div>
                                        <Link to="/assessment">
                                            <Button variant="secondary" size="sm">Edit Profile</Button>
                                        </Link>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        <div className="stat-card">
                                            <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Current Role</p>
                                            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                                                {profile?.currentRole || 'Not set'}
                                            </p>
                                        </div>
                                        <div className="stat-card">
                                            <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Target Role</p>
                                            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                                                {profile?.targetRole || 'Not set'}
                                            </p>
                                        </div>
                                        <div className="stat-card">
                                            <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Experience</p>
                                            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                                                {profile?.yearsOfExperience || 0} years
                                            </p>
                                        </div>
                                        <div className="stat-card">
                                            <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Industry</p>
                                            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                                                {profile?.industry || 'Not set'}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="heading-4 mb-3.5">Quick Actions</h2>
                                <div className="space-y-3">
                                    {quickActions.map((action) => (
                                        <RecommendationCard
                                            key={action.link}
                                            {...action}
                                            actionText="Open"
                                        />
                                    ))}
                                </div>
                            </div>

                            <Card className="bg-[var(--color-secondary)] border-none text-white">
                                <CardContent className="py-5 text-center">
                                    <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mx-auto mb-3.5">
                                        <MessageSquare className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="heading-4 !text-white mb-1.5">
                                        Career Advisor Chat
                                    </h3>
                                    <p className="text-sm text-white/85 mb-5">
                                        Ask tailored questions about interviews, promotions, or skill transitions.
                                    </p>
                                    <Link to="/chat">
                                        <Button
                                            className="w-full !bg-white !text-[#2E5246] hover:!bg-[#FAF8F4]"
                                            icon={ArrowRight}
                                            iconPosition="right"
                                        >
                                            Open Advisor
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
