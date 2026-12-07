import { useState, useEffect, useCallback } from 'react';
import { Plus, Briefcase, TrendingUp, CheckCircle, Trash2, X, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useRefresh } from '../context/RefreshContext';
import applicationsAPI from '../services/applications.api';

const STATUS_COLUMNS = [
    { id: 'saved', title: 'Saved', dotColor: '#6F6B64' },
    { id: 'applied', title: 'Applied', dotColor: '#2D5F7C' },
    { id: 'interview', title: 'Interview', dotColor: '#B57B24' },
    { id: 'offer', title: 'Offer', dotColor: '#2F6F58' },
    { id: 'rejected', title: 'Rejected', dotColor: '#B93A2B' }
];

export default function Applications() {
    const { triggerRefresh } = useRefresh();
    const [applications, setApplications] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        jobTitle: '',
        company: '',
        location: '',
        status: 'saved'
    });

    const fetchData = useCallback(async (silent = false) => {
        if (!silent) setLoading(true);
        try {
            const [appsRes, statsRes] = await Promise.all([
                applicationsAPI.getAll(),
                applicationsAPI.getStats()
            ]);
            setApplications(appsRes.data.data || []);
            setStats(statsRes.data.data || null);
        } catch (error) {
            console.error('Failed to fetch applications:', error);
        } finally {
            if (!silent) setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await applicationsAPI.create({
                ...formData,
                appliedDate: formData.status === 'applied' ? new Date() : null
            });
            const created = res.data?.data;
            if (created) {
                setApplications((prev) => [created, ...prev]);
            }
            setShowForm(false);
            setFormData({ jobTitle: '', company: '', location: '', status: 'saved' });
            triggerRefresh('applications');
            toast.success('Application added');
            fetchData(true);
        } catch (error) {
            toast.error('Failed to add application');
        } finally {
            setSubmitting(false);
        }
    };

    const handleStatusChange = async (appId, newStatus) => {
        setApplications((prev) =>
            prev.map((app) => (app._id === appId ? { ...app, status: newStatus } : app))
        );
        try {
            await applicationsAPI.updateStatus(appId, newStatus);
            triggerRefresh('applications');
            toast.success(`Moved to ${newStatus}`);
            fetchData(true);
        } catch (error) {
            toast.error('Failed to update status');
            fetchData(true);
        }
    };

    const handleDelete = async (appId) => {
        const previous = applications;
        setApplications((prev) => prev.filter((app) => app._id !== appId));
        try {
            await applicationsAPI.delete(appId);
            triggerRefresh('applications');
            toast.success('Application removed');
            fetchData(true);
        } catch (error) {
            setApplications(previous);
            toast.error('Failed to remove application');
        }
    };

    const groupedApplications = STATUS_COLUMNS.reduce((acc, column) => {
        acc[column.id] = applications.filter((app) => app.status === column.id);
        return acc;
    }, {});

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="container-max">
                    {/* Header - Responsive stacked on mobile so button never overflows */}
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="caption mb-1 text-[var(--color-primary)]">Pipeline Tracker</p>
                            <h1 className="heading-2 mb-1">Job Applications</h1>
                            <p className="body">Organize every opportunity from initial save to final offer.</p>
                        </div>
                        <Button onClick={() => setShowForm(true)} icon={Plus} className="self-start sm:self-auto shrink-0">
                            Add Application
                        </Button>
                    </div>

                    {/* KPI Cards */}
                    {stats && (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            <Card className="h-full">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Total Tracked</p>
                                    <Briefcase className="w-4 h-4 text-[var(--color-primary)]" />
                                </div>
                                <p className="heading-3">{stats.total || 0}</p>
                            </Card>

                            <Card className="h-full">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Response Rate</p>
                                    <TrendingUp className="w-4 h-4 text-[var(--color-info)]" />
                                </div>
                                <p className="heading-3">{stats.responseRate || 0}%</p>
                            </Card>

                            <Card className="h-full">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Interviews</p>
                                    <CheckCircle className="w-4 h-4 text-[var(--color-sand)]" />
                                </div>
                                <p className="heading-3">{stats.byStatus?.interview || 0}</p>
                            </Card>

                            <Card className="h-full">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Offers</p>
                                    <CheckCircle className="w-4 h-4 text-[var(--color-success)]" />
                                </div>
                                <p className="heading-3">{stats.byStatus?.offer || 0}</p>
                            </Card>
                        </div>
                    )}

                    {/* Kanban Board */}
                    <div className="overflow-x-auto pb-2 -mx-1 px-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 lg:min-w-[1180px] gap-3.5">
                        {STATUS_COLUMNS.map((column) => {
                            const items = groupedApplications[column.id] || [];
                            return (
                                <Card key={column.id} className="p-4 flex flex-col min-w-0">
                                    <CardHeader className="mb-3">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                                style={{ backgroundColor: column.dotColor }}
                                            />
                                            <CardTitle className="text-sm whitespace-nowrap">{column.title}</CardTitle>
                                            <span className="ml-auto badge badge-secondary shrink-0">
                                                {items.length}
                                            </span>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-3 flex-1">
                                        {loading ? (
                                            <div className="h-20 rounded-lg bg-[var(--color-bg-tertiary)] animate-pulse" />
                                        ) : items.length === 0 ? (
                                            <p className="text-xs text-[var(--color-text-tertiary)] text-center py-6 border border-dashed border-[var(--color-border-primary)] rounded-xl">
                                                Empty
                                            </p>
                                        ) : (
                                            items.map((app) => (
                                                <div
                                                    key={app._id}
                                                    className="p-3 bg-[var(--color-bg-primary)] rounded-xl border border-[var(--color-border-primary)] space-y-2"
                                                >
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="min-w-0">
                                                            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] leading-snug break-words">
                                                                {app.jobTitle}
                                                            </h4>
                                                            <p className="text-xs font-medium text-[var(--color-text-secondary)] truncate">
                                                                {app.company}
                                                            </p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(app._id)}
                                                            aria-label={`Delete ${app.jobTitle}`}
                                                            className="p-1 rounded text-[var(--color-text-tertiary)] hover:text-[var(--color-error)] hover:bg-[var(--color-error-light)] transition-colors shrink-0"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>

                                                    {app.location && (
                                                        <p className="text-[11px] text-[var(--color-text-tertiary)] flex items-center gap-1 truncate">
                                                            <MapPin className="w-3 h-3 shrink-0" />
                                                            {app.location}
                                                        </p>
                                                    )}

                                                    {app.appliedDate && (
                                                        <p className="text-[11px] text-[var(--color-text-tertiary)]">
                                                            {format(new Date(app.appliedDate), 'MMM dd, yyyy')}
                                                        </p>
                                                    )}

                                                    <select
                                                        value={app.status}
                                                        aria-label={`Change status for ${app.jobTitle}`}
                                                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                                        className="w-full px-2 py-1.5 text-xs font-medium bg-white border border-[var(--color-border-primary)] rounded-lg text-[var(--color-text-primary)]"
                                                    >
                                                        {STATUS_COLUMNS.map((col) => (
                                                            <option key={col.id} value={col.id}>{col.title}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            ))
                                        )}
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                    </div>
                </div>
            </main>

            {/* Add Application Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4" onClick={() => setShowForm(false)}>
                    <div
                        className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] rounded-2xl p-6 max-w-md w-full shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="heading-3">Add Job Application</h3>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="p-1.5 rounded-lg hover:bg-[var(--color-bg-tertiary)]"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Job Title</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Senior Backend Engineer"
                                    value={formData.jobTitle}
                                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                    className="input"
                                />
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Company</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Stripe"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    className="input"
                                />
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Location</label>
                                <input
                                    type="text"
                                    placeholder="e.g., Singapore (Hybrid)"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="input"
                                />
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Stage</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="input"
                                >
                                    {STATUS_COLUMNS.map((col) => (
                                        <option key={col.id} value={col.id}>{col.title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="submit" loading={submitting} className="flex-1">
                                    Save Application
                                </Button>
                                <Button type="button" variant="secondary" onClick={() => setShowForm(false)} className="flex-1">
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
