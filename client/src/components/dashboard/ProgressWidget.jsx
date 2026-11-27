import { Link } from 'react-router-dom';
import { TrendingUp, Target } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Button from '../ui/Button';
import { useEffect, useState } from 'react';
import { useRefresh } from '../../context/RefreshContext';
import progressAPI from '../../services/progress.api';

export default function ProgressWidget() {
    const { refreshTriggers } = useRefresh();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [analyticsRes, goalsRes] = await Promise.all([
                    progressAPI.getAnalytics(),
                    progressAPI.getGoals('active')
                ]);
                setData({
                    analytics: analyticsRes.data.data,
                    goals: (goalsRes.data.data || []).slice(0, 3)
                });
            } catch (error) {
                console.error('Failed to fetch progress data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [refreshTriggers.skills, refreshTriggers.goals]);

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Progress Overview</CardTitle>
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
                    <CardTitle>Progress Overview</CardTitle>
                    <Link to="/progress">
                        <Button variant="secondary" size="sm">View All</Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                        <div className="flex items-center gap-1.5 mb-1">
                            <TrendingUp className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-xs text-[var(--color-text-tertiary)] font-medium">Total Skills</span>
                        </div>
                        <p className="heading-3">{data?.analytics?.totalSkills || 0}</p>
                    </div>
                    <div className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                        <div className="flex items-center gap-1.5 mb-1">
                            <Target className="w-4 h-4 text-[var(--color-secondary)]" />
                            <span className="text-xs text-[var(--color-text-tertiary)] font-medium">Active Goals</span>
                        </div>
                        <p className="heading-3">{data?.analytics?.activeGoals || 0}</p>
                    </div>
                </div>

                {data?.goals?.length > 0 ? (
                    <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-tertiary)]">
                            Active Goals
                        </p>
                        {data.goals.map((goal) => (
                            <div key={goal._id} className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)] rounded-xl">
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="text-sm font-medium text-[var(--color-text-primary)] truncate">{goal.title}</span>
                                    <span className="text-xs font-semibold text-[var(--color-primary-dark)] shrink-0">{goal.progress}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[var(--color-primary)] rounded-full transition-all"
                                        style={{ width: `${goal.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-[var(--color-text-tertiary)] py-5 text-sm">
                        No active goals yet.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
