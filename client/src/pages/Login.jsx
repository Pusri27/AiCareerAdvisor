import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, Compass, Eye, EyeOff, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [demoLoading, setDemoLoading] = useState(false);
    const { login, loginDemo } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDemo = async () => {
        setError('');
        setDemoLoading(true);
        try {
            await loginDemo();
            navigate('/dashboard');
        } catch (err) {
            setError('Unable to start demo workspace right now. Please try signing in.');
        } finally {
            setDemoLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-[var(--color-bg-primary)]">
            {/* Left Side - Editorial Brand Panel */}
            <div
                className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
                style={{ backgroundColor: 'var(--color-primary)' }}
            >
                <div className="relative z-10 flex flex-col justify-center px-16 text-white max-w-xl">
                    <Link to="/" className="inline-flex items-center gap-3 mb-12">
                        <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                            <Compass className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-serif text-2xl font-semibold text-white">CareerAI</span>
                    </Link>

                    <h1 className="heading-1 mb-5 !text-white">
                        Welcome back.
                    </h1>
                    <p className="body-large !text-white/90">
                        Pick up right where you left off — review your readiness score, skill milestones, and active interview pipeline.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <Link to="/" className="flex lg:hidden items-center gap-2.5 mb-8 justify-center">
                        <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: 'var(--color-primary)' }}
                        >
                            <Compass className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-serif text-xl font-semibold text-[var(--color-text-primary)]">CareerAI</span>
                    </Link>

                    <div className="mb-7">
                        <h2 className="heading-2 mb-2">Sign in</h2>
                        <p className="body">
                            Enter your account credentials or explore the live demo workspace.
                        </p>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="flex items-start gap-3 p-3.5 mb-5 rounded-xl bg-[var(--color-error-light)] border border-[var(--color-error)]/35"
                        >
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[var(--color-error)]" />
                            <p className="body-small text-[var(--color-error)] font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Email address"
                            type="email"
                            placeholder="you@company.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            autoComplete="email"
                            icon={Mail}
                        />

                        <div className="relative">
                            <Input
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                autoComplete="current-password"
                                icon={Lock}
                                className="pr-11"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                className="absolute right-3 top-[38px] p-1 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        <div className="pt-2 space-y-3">
                            <Button
                                type="submit"
                                className="w-full"
                                loading={loading}
                                size="lg"
                                icon={ArrowRight}
                                iconPosition="right"
                            >
                                Sign In
                            </Button>

                            <Button
                                type="button"
                                variant="secondary"
                                className="w-full"
                                loading={demoLoading}
                                size="lg"
                                icon={Play}
                                onClick={handleDemo}
                            >
                                Try Live Demo Workspace
                            </Button>
                        </div>
                    </form>

                    <p className="body text-center mt-7">
                        New to CareerAI?{' '}
                        <Link to="/register" className="font-semibold text-[var(--color-primary)] hover:underline">
                            Create an account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
