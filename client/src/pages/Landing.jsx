import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Target,
    Compass,
    Briefcase,
    GraduationCap,
    ArrowRight,
    CheckCircle2,
    TrendingUp,
    Kanban,
    Play
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const features = [
    {
        icon: Target,
        title: 'Skill Gap Diagnostics',
        description: 'Benchmark your current proficiency against your target role and pinpoint the exact competencies holding back your next promotion.',
        accent: 'var(--color-primary)',
        bg: 'var(--color-primary-lighter)'
    },
    {
        icon: Compass,
        title: 'Role Transition Roadmaps',
        description: 'Turn ambiguous career ambitions into phased milestones, required skill checklists, and realistic timelines.',
        accent: 'var(--color-secondary)',
        bg: 'var(--color-secondary-lighter)'
    },
    {
        icon: Briefcase,
        title: 'Curated Role Matching',
        description: 'Search live openings and rank roles by profile fit so you focus applications where your strengths stand out.',
        accent: 'var(--color-sand)',
        bg: 'var(--color-sand-light)'
    },
    {
        icon: Kanban,
        title: 'Application Pipeline & Goals',
        description: 'Track interviews from Saved to Offer, monitor skill velocity over time, and export clean PDF progress reports.',
        accent: 'var(--color-primary)',
        bg: 'var(--color-primary-lighter)'
    }
];

const workflowSteps = [
    {
        step: '01',
        title: 'Map your baseline profile',
        description: 'Enter your current role, target position, work preference, and skill proficiency ratings in under two minutes.',
        color: 'var(--color-primary)'
    },
    {
        step: '02',
        title: 'Generate your personalized plan',
        description: 'Receive a readiness score, prioritized skill gaps, tailored learning curriculum, and ranked job matches.',
        color: 'var(--color-secondary)'
    },
    {
        step: '03',
        title: 'Execute and measure weekly progress',
        description: 'Track skill goals, update interview stages on your Kanban board, and consult your career advisor whenever you pivot.',
        color: 'var(--color-sand)'
    }
];

const capabilities = [
    'Role-calibrated readiness score & skill radar',
    'Prioritized gap analysis with concrete timeframes',
    'Step-by-step career transition milestones',
    'Live job search paired with profile fit scoring',
    'Structured course curriculum & weekly study habits',
    'Kanban application tracker & PDF progress exports'
];

export default function Landing() {
    const { loginDemo } = useAuth();
    const navigate = useNavigate();
    const [demoLoading, setDemoLoading] = useState(false);

    const handleTryDemo = async () => {
        setDemoLoading(true);
        try {
            await loginDemo();
            toast.success('Welcome to the live demo workspace');
            navigate('/dashboard');
        } catch (err) {
            toast.error('Could not launch demo right now. Please sign in or create an account.');
        } finally {
            setDemoLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-20 md:pt-36 md:pb-24 px-4">
                <div className="container-max">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                        {/* Left Editorial Copy */}
                        <div className="lg:col-span-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] mb-6">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-secondary)' }} />
                                <span className="text-xs font-semibold tracking-wide text-[var(--color-text-secondary)]">
                                    Career Strategy Workspace
                                </span>
                            </div>

                            <h1 className="heading-1 mb-5">
                                Plan your next career move with{' '}
                                <span className="text-[var(--color-primary)]">clarity.</span>
                            </h1>

                            <p className="body-large mb-8 max-w-xl">
                                Benchmark your skills against real role expectations, build a concrete transition roadmap, match with relevant openings, and track every interview in one calm workspace.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 mb-8">
                                <Link to="/register">
                                    <Button size="lg" icon={ArrowRight} iconPosition="right">
                                        Start Free
                                    </Button>
                                </Link>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    icon={Play}
                                    loading={demoLoading}
                                    onClick={handleTryDemo}
                                >
                                    Try Live Demo
                                </Button>
                                <Link to="/login" className="btn btn-ghost">
                                    Sign in
                                </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--color-border-primary)] max-w-lg">
                                <div>
                                    <p className="font-serif text-xl font-semibold text-[var(--color-text-primary)]">6 Tools</p>
                                    <p className="text-xs text-[var(--color-text-tertiary)]">Unified workspace</p>
                                </div>
                                <div>
                                    <p className="font-serif text-xl font-semibold text-[var(--color-text-primary)]">Live Jobs</p>
                                    <p className="text-xs text-[var(--color-text-tertiary)]">Fit-ranked listings</p>
                                </div>
                                <div>
                                    <p className="font-serif text-xl font-semibold text-[var(--color-text-primary)]">PDF Export</p>
                                    <p className="text-xs text-[var(--color-text-tertiary)]">Progress reports</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Authentic Product Preview Card */}
                        <div className="lg:col-span-6">
                            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] rounded-2xl p-6 md:p-7 shadow-[var(--shadow-lg)]">
                                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--color-border-secondary)]">
                                    <div>
                                        <p className="caption mb-1">Career Readiness Snapshot</p>
                                        <h2 className="heading-4">Full-Stack → Senior Staff Engineer</h2>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--color-success-light)] border border-[var(--color-secondary)]/20 shrink-0">
                                        <TrendingUp className="w-4 h-4 text-[var(--color-secondary)]" />
                                        <span className="text-sm font-bold text-[var(--color-secondary-dark)]">76 / 100</span>
                                    </div>
                                </div>

                                {/* Labeled Skill Benchmarks */}
                                <div className="space-y-4 mb-6">
                                    {[
                                        { label: 'TypeScript & React Architecture', value: 84, status: 'Strong', color: 'var(--color-secondary)' },
                                        { label: 'Distributed System Design', value: 64, status: 'Priority Gap', color: 'var(--color-primary)' },
                                        { label: 'Cloud Infrastructure (AWS)', value: 58, status: 'In Progress', color: 'var(--color-sand)' },
                                    ].map((item) => (
                                        <div key={item.label}>
                                            <div className="flex items-center justify-between text-xs mb-1.5">
                                                <span className="font-medium text-[var(--color-text-primary)]">{item.label}</span>
                                                <span className="text-[var(--color-text-tertiary)] font-medium">
                                                    {item.value}% · {item.status}
                                                </span>
                                            </div>
                                            <div className="progress-container">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Mini Pipeline Summary */}
                                <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)]">
                                    <div>
                                        <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">Active Goals</p>
                                        <p className="text-base font-bold text-[var(--color-text-primary)] mt-0.5">2 on track</p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">Interviews</p>
                                        <p className="text-base font-bold text-[var(--color-secondary)] mt-0.5">1 scheduled</p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">Next Step</p>
                                        <p className="text-base font-bold text-[var(--color-primary)] mt-0.5">System Design</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-20 px-4 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border-primary)]">
                <div className="container-max">
                    <div className="max-w-2xl mb-12">
                        <p className="caption mb-2 text-[var(--color-primary)]">Workspace Modules</p>
                        <h2 className="heading-2 mb-3">
                            Every tool needed from self-assessment to signed offer
                        </h2>
                        <p className="body-large">
                            Stop scattering career notes across spreadsheets, bookmarks, and chat threads. Keep your growth plan connected end-to-end.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <div key={feature.title} className="card flex flex-col">
                                    <div
                                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                                        style={{ backgroundColor: feature.bg }}
                                    >
                                        <Icon className="w-5 h-5" style={{ color: feature.accent }} />
                                    </div>
                                    <h3 className="heading-4 mb-2">{feature.title}</h3>
                                    <p className="body-small">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="workflow" className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <p className="caption mb-2 text-[var(--color-secondary)]">Workflow</p>
                        <h2 className="heading-2 mb-3">From profile to action plan in three steps</h2>
                        <p className="body-large">Structured guidance tailored to your role, experience level, and preferred work style.</p>
                    </div>

                    <div className="space-y-6">
                        {workflowSteps.map((item) => (
                            <div
                                key={item.step}
                                className="card flex flex-col sm:flex-row gap-5 sm:items-center"
                            >
                                <div
                                    className="w-14 h-14 rounded-xl flex items-center justify-center font-serif text-xl font-bold text-white shrink-0"
                                    style={{ backgroundColor: item.color }}
                                >
                                    {item.step}
                                </div>
                                <div>
                                    <h3 className="heading-4 mb-1">{item.title}</h3>
                                    <p className="body">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capabilities Split Band */}
            <section id="capabilities" className="py-20 px-4" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container-max">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3">
                                Built for Real Transitions
                            </p>
                            <h2 className="heading-2 mb-4 !text-white">
                                Turn weekly learning into measurable career momentum
                            </h2>
                            <p className="text-base md:text-lg leading-relaxed mb-8 text-white/90">
                                Whether you are stepping into a senior engineering track, shifting domains, or organizing an active job search, CareerAI keeps your preparation structured and accountable.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to="/register"
                                    className="btn btn-large shadow-md"
                                    style={{ backgroundColor: '#FFFFFF', color: '#2E5246' }}
                                >
                                    Create Free Account
                                </Link>
                                <button
                                    type="button"
                                    disabled={demoLoading}
                                    onClick={handleTryDemo}
                                    className="btn btn-large hover:bg-white/15"
                                    style={{
                                        backgroundColor: 'transparent',
                                        color: '#FFFFFF',
                                        border: '1.5px solid rgba(255, 255, 255, 0.78)'
                                    }}
                                >
                                    {demoLoading ? 'Loading...' : 'Explore Live Demo'}
                                </button>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3.5">
                            {capabilities.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 p-4 rounded-xl bg-white/10 border border-white/20"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-[#F6D399] shrink-0 mt-0.5" />
                                    <span className="text-sm font-medium text-white leading-snug">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="rounded-2xl p-10 md:p-14 text-center bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] shadow-[var(--shadow-md)]">
                        <GraduationCap className="w-10 h-10 text-[var(--color-primary)] mx-auto mb-4" />
                        <h2 className="heading-2 mb-3">Ready to map out your next chapter?</h2>
                        <p className="body-large mb-8 max-w-xl mx-auto">
                            Create your account in seconds or launch the pre-populated demo workspace to explore every feature immediately.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link to="/register">
                                <Button size="lg" icon={ArrowRight} iconPosition="right">
                                    Start Free Account
                                </Button>
                            </Link>
                            <Button
                                variant="secondary"
                                size="lg"
                                icon={Play}
                                loading={demoLoading}
                                onClick={handleTryDemo}
                            >
                                Try Live Demo
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
