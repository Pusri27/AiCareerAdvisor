import { Link } from 'react-router-dom';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Button from '../ui/Button';
import { useEffect, useState } from 'react';
import { useRefresh } from '../../context/RefreshContext';
import applicationsAPI from '../../services/applications.api';

const STATUS_STYLES = {
    saved: 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]',
    applied: 'bg-[var(--color-info-light)] text-[var(--color-info)]',
    interview: 'bg-[var(--color-warning-light)] text-[var(--color-warning)]',
    offer: 'bg-[var(--color-success-light)] text-[var(--color-success)]',
    rejected: 'bg-[var(--color-error-light)] text-[var(--color-error)]',
};

export default function ApplicationsWidget() {
    const { refreshTriggers } = useRefresh();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [appsRes, statsRes] = await Promise.all([
                    applicationsAPI.getAll(),
                    applicationsAPI.getStats()
                ]);
                setData({
                    applications: (appsRes.data.data || []).slice(0, 3),
                    stats: statsRes.data.data
                });
            } catch (error) {
                console.error('Failed to fetch applications:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [refreshTriggers.applications]);

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Job Applications</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="animate-pulse space-y-3">
                        <div className="h-14 bg-[var(--color-bg-tertiary)] rounded-lg" />
                        <div className="h-14 bg-[var(--color-bg-tertiary)] rounded-lg" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center justify-between gap-2">
                    <CardTitle>Application Pipeline</CardTitle>
                    <Link to="/applications">
                        <Button variant="secondary" size="sm">View Board</Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                    <div className="text-center p-2.5 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                        <p className="heading-4">{data?.stats?.total || 0}</p>
                        <p className="text-xs text-[var(--color-text-tertiary)]">Total</p>
                    </div>
                    <div className="text-center p-2.5 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                        <p className="heading-4">{data?.stats?.byStatus?.interview || 0}</p>
                        <p className="text-xs text-[var(--color-text-tertiary)]">Interviews</p>
                    </div>
                    <div className="text-center p-2.5 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                        <p className="heading-4">{data?.stats?.byStatus?.offer || 0}</p>
                        <p className="text-xs text-[var(--color-text-tertiary)]">Offers</p>
                    </div>
                </div>

                {data?.applications?.length > 0 ? (
                    <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-tertiary)]">
                            Recent Roles
                        </p>
                        {data.applications.map((app) => (
                            <div key={app._id} className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{app.jobTitle}</p>
                                        <p className="text-xs text-[var(--color-text-tertiary)] truncate">{app.company}</p>
                                    </div>
                                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize shrink-0 ${STATUS_STYLES[app.status] || STATUS_STYLES.saved}`}>
                                        {app.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-[var(--color-text-tertiary)] py-5 text-sm">
                        No tracked applications yet.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
