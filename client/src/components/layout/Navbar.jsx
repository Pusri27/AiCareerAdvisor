import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Target,
    Compass,
    Briefcase,
    GraduationCap,
    MessageSquare,
    LogOut,
    Menu,
    X,
    TrendingUp,
    Kanban
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navGroups = [
    {
        title: 'Workspace',
        items: [
            { path: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
            { path: '/assessment', icon: Target, label: 'Skills' },
            { path: '/progress', icon: TrendingUp, label: 'Progress' },
        ]
    },
    {
        title: 'Career',
        items: [
            { path: '/roadmap', icon: Compass, label: 'Roadmap' },
            { path: '/jobs', icon: Briefcase, label: 'Jobs' },
            { path: '/applications', icon: Kanban, label: 'Tracker' },
        ]
    },
    {
        title: 'Coaching',
        items: [
            { path: '/learning', icon: GraduationCap, label: 'Learning' },
            { path: '/chat', icon: MessageSquare, label: 'Advisor' },
        ]
    }
];

const flatNavItems = navGroups.flatMap((g) => g.items);

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        setMobileMenuOpen(false);
        localStorage.removeItem('token');
        window.location.assign('/');
    };

    const firstName = user?.name?.split(' ')[0] || 'Account';
    const initials = (user?.name || 'U')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F4]/95 border-b border-[var(--color-border-primary)] backdrop-blur-md">
            <div className="container-max">
                <div className="flex items-center justify-between h-16 gap-3">
                    {/* Brand */}
                    <Link
                        to={user ? '/dashboard' : '/'}
                        className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none"
                    >
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: 'var(--color-primary)' }}
                        >
                            <Compass className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-serif text-lg font-semibold tracking-tight text-[var(--color-text-primary)] whitespace-nowrap">
                            CareerAI
                        </span>
                    </Link>

                    {/* Desktop Authenticated Navigation (Compact single-row, zero overflow) */}
                    {user ? (
                        <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 min-w-0 shrink">
                            {flatNavItems.map((item) => {
                                const isActive = location.pathname === item.path;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                                            isActive
                                                ? 'bg-[var(--color-primary-lighter)] text-[var(--color-primary-dark)] font-semibold'
                                                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                                        }`}
                                    >
                                        <Icon className="w-3.5 h-3.5 shrink-0" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    ) : (
                        <nav aria-label="Public" className="hidden md:flex items-center gap-6">
                            <a href="#features" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                                Features
                            </a>
                            <a href="#workflow" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                                How it works
                            </a>
                            <a href="#capabilities" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                                Capabilities
                            </a>
                        </nav>
                    )}

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                        {user ? (
                            <>
                                <Link
                                    to="/assessment"
                                    title="Edit Career Profile & Skills"
                                    className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] transition-colors"
                                >
                                    <div
                                        className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                                        style={{ backgroundColor: 'var(--color-secondary)' }}
                                    >
                                        {initials}
                                    </div>
                                    <span className="text-xs font-medium text-[var(--color-text-primary)] max-w-[90px] truncate">
                                        {firstName}
                                    </span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-error)] hover:bg-[var(--color-error-light)] transition-colors whitespace-nowrap"
                                    title="Sign out"
                                >
                                    <LogOut className="w-3.5 h-3.5" />
                                    <span>Sign out</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                                    aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                    className="lg:hidden p-2 rounded-lg text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                                >
                                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="btn btn-ghost btn-small">
                                    Sign in
                                </Link>
                                <Link to="/register" className="btn btn-primary btn-small">
                                    Get started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Drawer for Authenticated Users */}
            {user && mobileMenuOpen && (
                <div className="lg:hidden border-t border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
                    <div className="container-max py-4 space-y-4">
                        <div className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                                style={{ backgroundColor: 'var(--color-primary)' }}
                            >
                                {initials}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{user.name}</p>
                                <p className="text-xs text-[var(--color-text-tertiary)] truncate">{user.email}</p>
                            </div>
                        </div>

                        {navGroups.map((group) => (
                            <div key={group.title}>
                                <p className="px-3 mb-1.5 caption">{group.title}</p>
                                <div className="space-y-1">
                                    {group.items.map((item) => {
                                        const isActive = location.pathname === item.path;
                                        const Icon = item.icon;
                                        return (
                                            <Link
                                                key={item.path}
                                                to={item.path}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                                    isActive
                                                        ? 'bg-[var(--color-primary-lighter)] text-[var(--color-primary-dark)] font-semibold'
                                                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]'
                                                }`}
                                            >
                                                <Icon className="w-4 h-4 shrink-0" />
                                                <span>{item.label}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        <div className="pt-2 border-t border-[var(--color-border-primary)]">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[var(--color-error)] hover:bg-[var(--color-error-light)] transition-colors"
                            >
                                <LogOut className="w-4 h-4 shrink-0" />
                                <span>Sign out</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
