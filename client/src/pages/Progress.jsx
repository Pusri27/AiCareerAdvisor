import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, Target, Award, Calendar, X, Trash2, AlertTriangle, Plus, Download, RefreshCw } from 'lucide-react';
import showToast from '../utils/toast';
import { getDaysUntilDeadline, getDeadlineStatus } from '../utils/helpers';
import { validators, validate } from '../utils/validation';
import { exportProgressReport } from '../utils/exportPDF';
import { SkeletonGoal } from '../components/ui/Skeleton';
import { useRefresh } from '../context/RefreshContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import progressAPI from '../services/progress.api';
import { profileAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CHART_COLORS = ['#C85D3B', '#3E6B5C', '#B57B24', '#2D5F7C', '#8C4A3B'];

export default function Progress() {
    const { profile } = useAuth();
    const { triggerRefresh } = useRefresh();
    const [timeRange, setTimeRange] = useState('30');
    const [skillHistory, setSkillHistory] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showGoalForm, setShowGoalForm] = useState(false);
    const [goalForm, setGoalForm] = useState({
        title: '',
        targetSkill: '',
        targetLevel: 80,
        deadline: '',
        milestones: []
    });
    const [formErrors, setFormErrors] = useState({});
    const [newMilestone, setNewMilestone] = useState('');
    const [autoSeeded, setAutoSeeded] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState({ show: false, goalId: null, goalTitle: '' });
    const [isExporting, setIsExporting] = useState(false);

    const fetchData = useCallback(async (silent = false) => {
        if (!silent) setLoading(true);
        try {
            const [historyRes, analyticsRes, goalsRes] = await Promise.all([
                progressAPI.getSkillHistory(parseInt(timeRange, 10)),
                progressAPI.getAnalytics(),
                progressAPI.getGoals('active')
            ]);

            setSkillHistory(historyRes.data.data?.skills || []);
            setAnalytics(analyticsRes.data.data);
            setGoals(goalsRes.data.data || []);
        } catch (error) {
            console.error('Failed to fetch progress data:', error);
        } finally {
            if (!silent) setLoading(false);
        }
    }, [timeRange]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        const autoSeed = async () => {
            if (!autoSeeded && skillHistory.length === 0 && profile?.skills?.length > 0 && !loading) {
                try {
                    await profileAPI.updateSkills(profile.skills);
                    setAutoSeeded(true);
                    setTimeout(() => fetchData(), 400);
                } catch (error) {
                    console.error('Auto-seed failed:', error);
                }
            }
        };
        autoSeed();
    }, [skillHistory.length, profile, loading, autoSeeded, fetchData]);

    const seedSkillHistory = async () => {
        if (!profile?.skills || profile.skills.length === 0) {
            showToast.error('Add skills in Skill Assessment first to start tracking history.');
            return;
        }
        try {
            await profileAPI.updateSkills(profile.skills);
            showToast.success('Skill snapshot recorded');
            fetchData();
        } catch (error) {
            showToast.error('Failed to record skill snapshot');
        }
    };

    const validateGoalForm = () => {
        const errors = {};
        errors.title = validate(goalForm.title, [
            validators.required,
            validators.minLength(3),
            validators.maxLength(100)
        ]);
        errors.targetSkill = validate(goalForm.targetSkill, [validators.required]);
        errors.targetLevel = validate(goalForm.targetLevel, [validators.required, validators.range(1, 100)]);
        errors.deadline = validate(goalForm.deadline, [validators.required, validators.futureDate]);

        Object.keys(errors).forEach((key) => {
            if (!errors[key]) delete errors[key];
        });

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleCreateGoal = async (e) => {
        e.preventDefault();
        if (!validateGoalForm()) {
            showToast.error('Please check the highlighted form fields');
            return;
        }

        try {
            const currentSkillLevel = profile?.skills?.find((s) => s.name === goalForm.targetSkill)?.level || 0;
            const res = await progressAPI.createGoal({
                ...goalForm,
                startingLevel: currentSkillLevel,
                currentLevel: currentSkillLevel
            });
            const createdGoal = res.data?.data;
            if (createdGoal) {
                setGoals((prev) => [createdGoal, ...prev]);
            }
            triggerRefresh('goals');
            showToast.success('Goal created');
            setShowGoalForm(false);
            setGoalForm({ title: '', targetSkill: '', targetLevel: 80, deadline: '', milestones: [] });
            setFormErrors({});
            setNewMilestone('');
            fetchData(true);
        } catch (error) {
            console.error('Failed to create goal:', error);
            showToast.error('Failed to create goal');
        }
    };

    const addMilestone = () => {
        if (newMilestone.trim()) {
            setGoalForm({
                ...goalForm,
                milestones: [...goalForm.milestones, { title: newMilestone.trim(), completed: false }]
            });
            setNewMilestone('');
        }
    };

    const removeMilestone = (index) => {
        setGoalForm({
            ...goalForm,
            milestones: goalForm.milestones.filter((_, i) => i !== index)
        });
    };

    const confirmDelete = async () => {
        try {
            await progressAPI.deleteGoal(deleteConfirm.goalId);
            setGoals((prev) => prev.filter((g) => g._id !== deleteConfirm.goalId));
            triggerRefresh('goals');
            setDeleteConfirm({ show: false, goalId: null, goalTitle: '' });
            showToast.success('Goal deleted');
            fetchData(true);
        } catch (error) {
            showToast.error('Failed to delete goal');
        }
    };

    const activeSkillNames = profile?.skills?.map((s) => s.name) || [];
    const filteredSkillHistory = skillHistory.filter((skill) => activeSkillNames.includes(skill.name));

    const chartData = filteredSkillHistory.length > 0
        ? (filteredSkillHistory[0]?.history || []).map((point, index) => {
            const dataPoint = { date: format(new Date(point.date), 'MMM dd') };
            filteredSkillHistory.forEach((skill) => {
                if (skill.history[index]) {
                    dataPoint[skill.name] = skill.history[index].level;
                }
            });
            return dataPoint;
        })
        : [];

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="container-max">
                    {/* Header */}
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="caption mb-1 text-[var(--color-primary)]">Growth Analytics</p>
                            <h1 className="heading-2 mb-1">Progress Tracking</h1>
                            <p className="body">Monitor skill velocity and achieve your target milestones.</p>
                        </div>
                        <Button
                            onClick={async () => {
                                setIsExporting(true);
                                try {
                                    const result = await exportProgressReport({
                                        skills: profile?.skills || [],
                                        goals,
                                        analytics
                                    });
                                    if (result.success) {
                                        showToast.success(`Exported ${result.fileName}`);
                                    } else {
                                        showToast.error('Failed to export PDF');
                                    }
                                } catch {
                                    showToast.error('Export failed');
                                } finally {
                                    setIsExporting(false);
                                }
                            }}
                            disabled={isExporting}
                            variant="secondary"
                            className="shrink-0"
                        >
                            {isExporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                            <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
                        </Button>
                    </div>

                    {/* KPI Cards */}
                    {analytics && (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            <Card className="h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Total Skills</p>
                                    <TrendingUp className="w-4 h-4 text-[var(--color-primary)]" />
                                </div>
                                <p className="heading-3">{analytics.totalSkills}</p>
                            </Card>

                            <Card className="h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Avg Improvement</p>
                                    <Award className="w-4 h-4 text-[var(--color-success)]" />
                                </div>
                                <p className="heading-3">+{analytics.avgImprovement}</p>
                            </Card>

                            <Card className="h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Top Skill</p>
                                    <Target className="w-4 h-4 text-[var(--color-info)]" />
                                </div>
                                <p className="heading-4 truncate">{analytics.mostImproved?.skill || '—'}</p>
                            </Card>

                            <Card className="h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)]">Active Goals</p>
                                    <Calendar className="w-4 h-4 text-[var(--color-sand)]" />
                                </div>
                                <p className="heading-3">{goals.length}</p>
                            </Card>
                        </div>
                    )}

                    {/* Skill Progress Chart */}
                    <Card className="mb-8">
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <CardTitle>Skill Trajectory</CardTitle>
                                    <CardDescription>Proficiency snapshots over time</CardDescription>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <Button variant="secondary" size="sm" onClick={fetchData} icon={RefreshCw}>
                                        Refresh
                                    </Button>
                                    <select
                                        value={timeRange}
                                        onChange={(e) => setTimeRange(e.target.value)}
                                        aria-label="Time range"
                                        className="px-3 py-1.5 bg-white border border-[var(--color-border-primary)] rounded-lg text-xs font-medium text-[var(--color-text-primary)]"
                                    >
                                        <option value="7">Last 7 days</option>
                                        <option value="30">Last 30 days</option>
                                        <option value="90">Last 90 days</option>
                                    </select>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {chartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={290}>
                                    <LineChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#E4DDD2" />
                                        <XAxis dataKey="date" stroke="#6F6B64" fontSize={12} />
                                        <YAxis stroke="#6F6B64" domain={[0, 100]} fontSize={12} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#FFFFFF',
                                                border: '1px solid #E4DDD2',
                                                borderRadius: '10px',
                                                fontSize: '12px'
                                            }}
                                        />
                                        <Legend />
                                        {filteredSkillHistory.map((skill, index) => (
                                            <Line
                                                key={skill.name}
                                                type="monotone"
                                                dataKey={skill.name}
                                                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                                                strokeWidth={2.5}
                                                dot={{ r: 4 }}
                                            />
                                        ))}
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-56 flex flex-col items-center justify-center text-center">
                                    <p className="body-small mb-4">No skill snapshots yet. Capture your current skills to begin tracking.</p>
                                    <Button onClick={seedSkillHistory} variant="secondary">
                                        Record Current Skill Snapshot
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Active Goals */}
                    <Card>
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <CardTitle>Active Goals</CardTitle>
                                    <CardDescription>Set target skill levels and track milestones</CardDescription>
                                </div>
                                <Button onClick={() => setShowGoalForm(true)} icon={Plus} size="sm" className="shrink-0">
                                    Create Goal
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="space-y-4">
                                    <SkeletonGoal />
                                    <SkeletonGoal />
                                </div>
                            ) : goals.length > 0 ? (
                                <div className="space-y-4">
                                    {goals.map((goal) => {
                                        const daysLeft = getDaysUntilDeadline(goal.deadline);
                                        const status = getDeadlineStatus(daysLeft);
                                        return (
                                            <div
                                                key={goal._id}
                                                className="p-4 bg-[var(--color-bg-primary)] rounded-xl border border-[var(--color-border-primary)]"
                                            >
                                                <div className="flex items-start justify-between gap-3 mb-3">
                                                    <div className="min-w-0">
                                                        <h4 className="text-base font-semibold text-[var(--color-text-primary)] mb-0.5">
                                                            {goal.title}
                                                        </h4>
                                                        <p className="text-xs text-[var(--color-text-tertiary)]">
                                                            Target: {goal.targetSkill} · Goal Level {goal.targetLevel}%
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        <span className="badge badge-primary">{goal.progress || 0}%</span>
                                                        {status.urgent && (
                                                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium text-white ${status.color} inline-flex items-center gap-1`}>
                                                                <AlertTriangle className="w-3 h-3" />
                                                                {status.text}
                                                            </span>
                                                        )}
                                                        <button
                                                            type="button"
                                                            onClick={() => setDeleteConfirm({ show: true, goalId: goal._id, goalTitle: goal.title })}
                                                            className="p-1.5 rounded-lg text-[var(--color-text-tertiary)] hover:text-[var(--color-error)] hover:bg-[var(--color-error-light)] transition-colors"
                                                            aria-label={`Delete ${goal.title}`}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="w-full h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden mb-3">
                                                    <div
                                                        className="h-full bg-[var(--color-primary)] rounded-full transition-all"
                                                        style={{ width: `${goal.progress || 0}%` }}
                                                    />
                                                </div>

                                                {goal.milestones?.length > 0 && (
                                                    <div className="space-y-2 pt-1">
                                                        {goal.milestones.map((milestone, index) => (
                                                            <label key={index} className="flex items-center gap-2.5 cursor-pointer">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={Boolean(milestone.completed)}
                                                                    onChange={() => {
                                                                        progressAPI.completeMilestone(goal._id, index)
                                                                            .then(() => {
                                                                                showToast.success('Milestone updated');
                                                                                fetchData();
                                                                            })
                                                                            .catch(() => showToast.error('Failed to update milestone'));
                                                                    }}
                                                                    className="w-4 h-4 accent-[var(--color-primary)]"
                                                                />
                                                                <span className={`text-sm ${milestone.completed ? 'line-through text-[var(--color-text-tertiary)]' : 'text-[var(--color-text-primary)]'}`}>
                                                                    {milestone.title}
                                                                </span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <Target className="w-10 h-10 mx-auto mb-3 text-[var(--color-text-tertiary)]" />
                                    <p className="body mb-4">No active goals yet.</p>
                                    <Button onClick={() => setShowGoalForm(true)} icon={Plus}>
                                        Create Your First Goal
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>

            {/* Goal Creation Modal */}
            {showGoalForm && (
                <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4" onClick={() => setShowGoalForm(false)}>
                    <div
                        className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="heading-3">Create New Goal</h3>
                            <button
                                type="button"
                                onClick={() => setShowGoalForm(false)}
                                className="p-1.5 hover:bg-[var(--color-bg-tertiary)] rounded-lg"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleCreateGoal} className="space-y-4">
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Goal Title</label>
                                <input
                                    type="text"
                                    required
                                    value={goalForm.title}
                                    onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                                    placeholder="e.g., Master Distributed System Design"
                                    className="input"
                                />
                                {formErrors.title && <p className="text-xs text-[var(--color-error)] mt-1">{formErrors.title}</p>}
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Target Skill</label>
                                {profile?.skills?.length > 0 ? (
                                    <select
                                        required
                                        value={goalForm.targetSkill}
                                        onChange={(e) => setGoalForm({ ...goalForm, targetSkill: e.target.value })}
                                        className="input"
                                    >
                                        <option value="">Select a skill</option>
                                        {profile.skills.map((skill) => (
                                            <option key={skill.name} value={skill.name}>{skill.name}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type="text"
                                        required
                                        value={goalForm.targetSkill}
                                        onChange={(e) => setGoalForm({ ...goalForm, targetSkill: e.target.value })}
                                        placeholder="e.g., System Design"
                                        className="input"
                                    />
                                )}
                                {formErrors.targetSkill && <p className="text-xs text-[var(--color-error)] mt-1">{formErrors.targetSkill}</p>}
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">
                                    Target Level: {goalForm.targetLevel}%
                                </label>
                                <input
                                    type="range"
                                    min="10"
                                    max="100"
                                    value={goalForm.targetLevel}
                                    onChange={(e) => setGoalForm({ ...goalForm, targetLevel: parseInt(e.target.value, 10) })}
                                    className="w-full accent-[var(--color-primary)]"
                                />
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Deadline</label>
                                <input
                                    type="date"
                                    required
                                    value={goalForm.deadline}
                                    onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="input"
                                />
                                {formErrors.deadline && <p className="text-xs text-[var(--color-error)] mt-1">{formErrors.deadline}</p>}
                            </div>
                            <div>
                                <label className="body-small font-medium mb-1.5 block text-[var(--color-text-primary)]">Milestones (Optional)</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={newMilestone}
                                        onChange={(e) => setNewMilestone(e.target.value)}
                                        placeholder="Add a milestone"
                                        className="input flex-1"
                                    />
                                    <Button type="button" onClick={addMilestone} variant="secondary" size="sm">Add</Button>
                                </div>
                                {goalForm.milestones.length > 0 && (
                                    <div className="space-y-1.5">
                                        {goalForm.milestones.map((m, idx) => (
                                            <div key={idx} className="flex items-center justify-between px-3 py-2 bg-[var(--color-bg-primary)] rounded-lg text-sm">
                                                <span>{m.title}</span>
                                                <button type="button" onClick={() => removeMilestone(idx)} className="text-[var(--color-error)]">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="submit" className="flex-1">Create Goal</Button>
                                <Button type="button" variant="secondary" onClick={() => setShowGoalForm(false)} className="flex-1">
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm.show && (
                <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4" onClick={() => setDeleteConfirm({ show: false, goalId: null, goalTitle: '' })}>
                    <div
                        className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] rounded-2xl p-6 max-w-md w-full shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start gap-3.5 mb-5">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-error-light)] flex items-center justify-center shrink-0">
                                <AlertTriangle className="w-5 h-5 text-[var(--color-error)]" />
                            </div>
                            <div>
                                <h3 className="heading-4 mb-1">Delete Goal?</h3>
                                <p className="body-small">
                                    Are you sure you want to delete <strong className="text-[var(--color-text-primary)]">{deleteConfirm.goalTitle}</strong>?
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={confirmDelete}
                                className="flex-1 !bg-[var(--color-error)] hover:!opacity-90"
                                icon={Trash2}
                            >
                                Delete
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => setDeleteConfirm({ show: false, goalId: null, goalTitle: '' })}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
