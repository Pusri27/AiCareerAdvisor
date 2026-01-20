import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, AlertCircle, Target } from 'lucide-react';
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
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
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

        // Check password complexity
        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        const hasNumber = /\d/.test(formData.password);

        if (!hasUpperCase || !hasLowerCase || !hasNumber) {
            setError('Password must contain at least one uppercase letter, one lowercase letter, and one number');
            return;
        }

        setLoading(true);

        try {
            await register(formData.name, formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            // Handle validation errors from backend
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                const errorMessages = err.response.data.errors.map(e => e.message).join('. ');
                setError(errorMessages);
            } else {
                setError(err.response?.data?.message || 'Registration failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-[var(--color-bg-primary)]">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
                style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 w-96 h-96 rounded-full"
                        style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)', filter: 'blur(60px)' }}>
                    </div>
                    <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full"
                        style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)', filter: 'blur(60px)' }}>
                    </div>
                </div>

                <div className="relative z-10 flex flex-col justify-center px-16 text-white w-full">
                    <Link to="/" className="flex items-center gap-3 mb-16">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Target className="w-7 h-7 text-white" />
                        </div>
                        <span className="heading-3 text-white">CareerAI</span>
                    </Link>

                    <h1 className="heading-1 mb-6 text-white">
                        Start Your Journey
                    </h1>
                    <p className="body-large text-white/90 max-w-md leading-relaxed">
                        Join thousands of professionals using AI to navigate their career paths. Create your account and get personalized insights in minutes.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Mobile Logo */}
                    <Link to="/" className="flex lg:hidden items-center gap-3 mb-8 justify-center">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: 'var(--color-secondary)' }}>
                            <Target className="w-6 h-6 text-white" />
                        </div>
                        <span className="heading-4 text-gradient-secondary">CareerAI</span>
                    </Link>

                    <div className="mb-8">
                        <h2 className="heading-2 mb-3">Create Account</h2>
                        <p className="body">
                            Start your AI-powered career journey today
                        </p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="flex items-start gap-3 p-4 mb-6 rounded-lg"
                            style={{
                                backgroundColor: 'var(--color-error-light)',
                                border: '1px solid var(--color-error)'
                            }}
                        >
                            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5"
                                style={{ color: 'var(--color-error)' }} />
                            <p className="body-small" style={{ color: 'var(--color-error)' }}>
                                {error}
                            </p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            icon={User}
                        />

                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            autoComplete="email"
                            icon={Mail}
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Min. 8 characters (A-Z, a-z, 0-9)"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                            autoComplete="new-password"
                            icon={Lock}
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="Re-enter password"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            required
                            autoComplete="new-password"
                            icon={Lock}
                        />

                        <div className="pt-2">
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
                        </div>
                    </form>

                    <div className="mt-8">
                        <p className="body text-center">
                            Already have an account?{' '}
                            <Link to="/login" className="font-semibold"
                                style={{ color: 'var(--color-secondary)' }}>
                                Sign in
                            </Link>
                        </p>
                    </div>

                    <p className="text-center body-small mt-6" style={{ color: 'var(--color-text-tertiary)' }}>
                        By registering, you agree to our{' '}
                        <a href="#" className="underline hover:no-underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="underline hover:no-underline">Privacy Policy</a>.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
