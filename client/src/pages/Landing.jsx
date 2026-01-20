import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Sparkles,
    Target,
    TrendingUp,
    Brain,
    Zap,
    ArrowRight,
    CheckCircle,
    BarChart3,
    Rocket,
    Users,
    Award
} from 'lucide-react';
import Button from '../components/ui/Button';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const features = [
    {
        icon: Brain,
        title: 'AI-Powered Analysis',
        description: 'Deep insights into your career trajectory using advanced machine learning',
        color: 'var(--color-primary)'
    },
    {
        icon: Target,
        title: 'Skill Gap Identification',
        description: 'Pinpoint exactly what skills you need to reach your next milestone',
        color: 'var(--color-secondary)'
    },
    {
        icon: TrendingUp,
        title: 'Career Roadmapping',
        description: 'Clear, actionable steps tailored to your unique career path',
        color: 'var(--color-accent)'
    },
    {
        icon: Zap,
        title: 'Smart Job Matching',
        description: 'Discover opportunities that align perfectly with your profile',
        color: 'var(--color-primary)'
    }
];

const stats = [
    { value: '95%', label: 'Success Rate', icon: Award },
    { value: '10k+', label: 'Professionals Helped', icon: Users },
    { value: '50+', label: 'Career Paths', icon: Rocket },
];

const benefits = [
    'Personalized AI career coaching',
    'Real-time job market insights',
    'Skill-based learning paths',
    'Interview preparation support',
    'Salary negotiation guidance',
    'Professional network building'
];

export default function Landing() {
    return (
        <div className="min-h-screen bg-[var(--color-bg-primary)] relative overflow-hidden">
            {/* Subtle Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                {/* Organic shapes */}
                <div className="absolute top-20 right-10 w-96 h-96 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, var(--color-primary-lighter) 0%, transparent 70%)',
                        filter: 'blur(60px)'
                    }}>
                </div>
                <div className="absolute bottom-40 left-20 w-80 h-80 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, var(--color-secondary-lighter) 0%, transparent 70%)',
                        filter: 'blur(60px)'
                    }}>
                </div>
            </div>

            <div className="relative z-10">
                <Navbar />

                {/* Hero Section - Editorial Layout */}
                <section className="pt-32 pb-24 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            {/* Left Content */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary-lighter)] border border-[var(--color-primary-light)] mb-8">
                                    <Sparkles className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                                    <span className="caption" style={{ color: 'var(--color-primary-dark)' }}>
                                        AI-Powered Career Guidance
                                    </span>
                                </div>

                                {/* Headline - Editorial Style */}
                                <h1 className="heading-1 mb-6">
                                    Navigate Your Career with{' '}
                                    <span className="text-gradient">Intelligence</span>
                                </h1>

                                {/* Subheadline */}
                                <p className="body-large mb-10 max-w-xl">
                                    Get personalized career insights, identify skill gaps, and discover your perfect career path with AI-powered analysis.
                                </p>

                                {/* CTA Buttons */}
                                <div className="flex flex-wrap gap-4 mb-12">
                                    <Link to="/register">
                                        <Button size="lg" icon={ArrowRight} iconPosition="right">
                                            Start Free Analysis
                                        </Button>
                                    </Link>
                                    <Link to="/login">
                                        <Button variant="outline" size="lg">
                                            Sign In
                                        </Button>
                                    </Link>
                                </div>

                                {/* Stats */}
                                <div className="flex flex-wrap gap-6">
                                    {stats.map((stat, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 + index * 0.1 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="w-12 h-12 rounded-lg flex items-center justify-center"
                                                style={{ backgroundColor: 'var(--color-primary-lighter)' }}>
                                                <stat.icon className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
                                            </div>
                                            <div>
                                                <div className="heading-4">{stat.value}</div>
                                                <div className="caption" style={{ color: 'var(--color-text-secondary)' }}>
                                                    {stat.label}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Right Visual */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="relative"
                            >
                                {/* Main Card */}
                                <div className="card p-8 relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                                            style={{ backgroundColor: 'var(--color-primary)' }}>
                                            <Brain className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <div className="heading-5">AI Career Analysis</div>
                                            <div className="body-small">Processing your profile...</div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        {[75, 60, 85].map((width, i) => (
                                            <div key={i}>
                                                <div className="progress-container">
                                                    <motion.div
                                                        className="progress-bar"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${width}%` }}
                                                        transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Floating Badge */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 }}
                                    className="absolute -top-6 -right-6 card p-4 shadow-lg"
                                    style={{ backgroundColor: 'var(--color-bg-secondary)' }}
                                >
                                    <div className="text-3xl font-bold" style={{ color: 'var(--color-primary)' }}>95%</div>
                                    <div className="caption">Success Rate</div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 px-4" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="heading-2 mb-4">
                                Everything You Need to Succeed
                            </h2>
                            <p className="body-large max-w-2xl mx-auto">
                                Four specialized AI agents working together to analyze your profile and guide your career
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="card-interactive h-full">
                                        <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                                            style={{ backgroundColor: `${feature.color}15` }}>
                                            <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                                        </div>
                                        <h3 className="heading-5 mb-3">
                                            {feature.title}
                                        </h3>
                                        <p className="body">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-24 px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="heading-2 mb-4">
                                Simple, Powerful Process
                            </h2>
                            <p className="body-large">
                                Get actionable career insights in three straightforward steps
                            </p>
                        </div>

                        <div className="space-y-12">
                            {[
                                {
                                    step: '01',
                                    title: 'Complete Your Profile',
                                    description: 'Share your skills, experience, and career aspirations with our platform',
                                    color: 'var(--color-primary)'
                                },
                                {
                                    step: '02',
                                    title: 'AI Analyzes Your Data',
                                    description: 'Our specialized agents evaluate your profile against current market trends',
                                    color: 'var(--color-secondary)'
                                },
                                {
                                    step: '03',
                                    title: 'Receive Your Plan',
                                    description: 'Get personalized recommendations and clear next steps for your career',
                                    color: 'var(--color-accent)'
                                }
                            ].map((item, index) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="flex gap-8 items-start"
                                >
                                    <div className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center font-display text-3xl font-bold text-white"
                                        style={{ backgroundColor: item.color }}>
                                        {item.step}
                                    </div>
                                    <div className="flex-1 pt-2">
                                        <h3 className="heading-3 mb-2">{item.title}</h3>
                                        <p className="body-large">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-24 px-4" style={{ backgroundColor: 'var(--color-secondary)' }}>
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 mb-6">
                                    <BarChart3 className="w-4 h-4 text-white" />
                                    <span className="caption text-white">Comprehensive Analysis</span>
                                </div>
                                <h2 className="heading-2 mb-6 text-white">
                                    Accelerate Your Career Growth
                                </h2>
                                <p className="body-large mb-8 text-white/90">
                                    Our AI analyzes your profile, identifies opportunities, and creates a personalized action plan to help you reach your goals faster.
                                </p>
                                <Link to="/register">
                                    <Button size="lg" variant="outline"
                                        className="bg-white text-[var(--color-secondary)] border-white hover:bg-white/90">
                                        Get Started Free
                                    </Button>
                                </Link>
                            </div>

                            <div className="space-y-4">
                                {benefits.map((benefit, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className="flex items-center gap-4 p-5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                                    >
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                            style={{ backgroundColor: 'var(--color-accent)' }}>
                                            <CheckCircle className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="body font-medium text-white">{benefit}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-24 px-4">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="card p-16 text-center relative overflow-hidden"
                            style={{
                                background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)`,
                                border: 'none'
                            }}
                        >
                            <div className="relative z-10">
                                <h2 className="heading-1 mb-6 text-white">
                                    Ready to Take Control?
                                </h2>
                                <p className="body-large mb-10 max-w-2xl mx-auto text-white/95">
                                    Join thousands of professionals using AI to navigate their career paths more effectively.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <Link to="/register">
                                        <Button size="lg"
                                            className="bg-white text-[var(--color-primary)] hover:bg-white/90 border-none">
                                            Start Free Analysis
                                        </Button>
                                    </Link>
                                    <Link to="/login">
                                        <Button variant="outline" size="lg"
                                            className="bg-transparent text-white border-white hover:bg-white hover:text-[var(--color-primary)]">
                                            Sign In
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </div>
        </div>
    );
}
