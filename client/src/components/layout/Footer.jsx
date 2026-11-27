import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Footer() {
    const { user } = useAuth();

    return (
        <footer className="border-t border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] py-12 px-4">
            <div className="container-max">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-8 border-b border-[var(--color-border-secondary)]">
                    <div>
                        <Link to={user ? '/dashboard' : '/'} className="inline-flex items-center gap-2.5 mb-3">
                            <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: 'var(--color-primary)' }}
                            >
                                <Compass className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-serif text-lg font-semibold text-[var(--color-text-primary)]">
                                CareerAI
                            </span>
                        </Link>
                        <p className="body-small max-w-xs">
                            Structured career diagnostics, role roadmaps, skill progression tracking, and pipeline management for ambitious professionals.
                        </p>
                    </div>

                    <div>
                        <h3 className="caption mb-3 text-[var(--color-text-primary)]">Platform</h3>
                        <ul className="space-y-2.5 text-sm">
                            {user ? (
                                <>
                                    <li><Link to="/dashboard" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Career Overview</Link></li>
                                    <li><Link to="/assessment" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Skill Diagnostics</Link></li>
                                    <li><Link to="/roadmap" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Role Roadmap</Link></li>
                                    <li><Link to="/applications" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Application Tracker</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><a href="#features" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Features</a></li>
                                    <li><a href="#workflow" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">How It Works</a></li>
                                    <li><a href="#capabilities" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Capabilities</a></li>
                                </>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h3 className="caption mb-3 text-[var(--color-text-primary)]">Account</h3>
                        <ul className="space-y-2.5 text-sm">
                            {user ? (
                                <>
                                    <li><Link to="/jobs" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Job Matches</Link></li>
                                    <li><Link to="/learning" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Learning Plan</Link></li>
                                    <li><Link to="/chat" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Career Advisor</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/register" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Create Free Account</Link></li>
                                    <li><Link to="/login" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">Sign In</Link></li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--color-text-tertiary)]">
                    <p>© {new Date().getFullYear()} CareerAI Inc. All rights reserved.</p>
                    <p>career.pusriananda.site</p>
                </div>
            </div>
        </footer>
    );
}
