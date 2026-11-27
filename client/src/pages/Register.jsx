import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, AlertCircle, Compass, Eye, EyeOff, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [demoLoading, setDemoLoading] = useState(false);
    const { register, loginDemo } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long');
            return;
        }

        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        const hasNumber = /\d/.test(formData.password);

        if (!hasUpperCase || !hasLowerCase || !hasNumber) {
            setError('Password must include at least one uppercase letter, one lowercase letter, and one number');
            return;
        }

        setLoading(true);

        try {
            await register(formData.name, formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                setError(err.response.data.errors.map((item) => item.message).join('. '));
            } else {
                setError(err.response?.data?.message || 'Registration failed. Please try again.');
            }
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
        } catch {
            setError('Unable to launch demo workspace right now.');
        } finally {
            setDemoLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-[var(--color-bg-primary)]">
            {/* Left Side - Editorial Brand Panel */}
            <div
                className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
                style={{ backgroundColor: 'var(--color-secondary)' }}
            >
                <div className="relative z-10 flex flex-col justify-center px-16 text-white max-w-xl">
                    <Link to="/" className="inline-flex items-center gap-3 mb-12">
                        <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                            <Compass className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-serif text-2xl font-semibold text-white">CareerAI</span>
                    </Link>

                    <h1 className="heading-1 mb-5 !text-white">
                        Build your roadmap.
                    </h1>
                    <p className="body-large !text-white/90">
                        Create your workspace to benchmark your skills, uncover growth priorities, and organize every role you target.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
                <div className="w-full max-w-md">
                    <Link to="/" className="flex lg:hidden items-center gap-2.5 mb-8 justify-center">
                        <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: 'var(--color-secondary)' }}
                        >
                            <Compass className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-serif text-xl font-semibold text-[var(--color-text-primary)]">CareerAI</span>
                    </Link>

                    <div className="mb-7">
                        <h2 className="heading-2 mb-2">Create account</h2>
                        <p className="body">Start your career readiness workspace in under a minute.</p>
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
                            label="Full name"
                            type="text"
                            placeholder="Jordan Taylor"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            icon={User}
                        />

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
                                placeholder="Min. 8 chars (A-Z, a-z, 0-9)"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                autoComplete="new-password"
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

                        <Input
                            label="Confirm password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Re-enter password"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            required
                            autoComplete="new-password"
                            icon={Lock}
                        />

                        <div className="pt-2 space-y-3">
                            <Button
                                type="submit"
                                className="w-full"
                                loading={loading}
                                size="lg"
                                icon={ArrowRight}
                                iconPosition="right"
                            >
                                Create Account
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
                                Try Live Demo First
                            </Button>
                        </div>
                    </form>

                    <p className="body text-center mt-7">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-[var(--color-secondary)] hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
