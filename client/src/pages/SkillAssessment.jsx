import { useState, useEffect } from 'react';
import {
    Plus,
    X,
    Save,
    Sparkles,
    ChevronRight,
    CheckCircle,
    AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useAgent } from '../hooks/useAgent';
import { useRefresh } from '../context/RefreshContext';
import { getSkillLevelColor, getSkillLevelBadge } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input, { Select } from '../components/ui/Input';
import { profileAPI } from '../services/api';

const skillCategories = [
    { value: 'technical', label: 'Technical' },
    { value: 'soft', label: 'Soft Skills' },
    { value: 'domain', label: 'Domain Knowledge' }
];

const workStyles = [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'On-site' },
    { value: 'flexible', label: 'Flexible' }
];

const popularSkills = [
    'JavaScript', 'TypeScript', 'Python', 'React', 'Node.js', 'SQL', 'AWS',
    'System Design', 'Project Management', 'Communication', 'Leadership',
    'Data Analysis', 'DevOps', 'Agile', 'UX Design'
];

export default function SkillAssessment() {
    const { profile, updateProfile, refreshProfile } = useAuth();
    const { triggerRefresh } = useRefresh();
    const { analyzeSkills } = useAgent();

    const [formData, setFormData] = useState({
        currentRole: profile?.currentRole || '',
        targetRole: profile?.targetRole || '',
        yearsOfExperience: profile?.yearsOfExperience || 0,
        industry: profile?.industry || '',
        preferredWorkStyle: profile?.preferredWorkStyle || 'flexible'
    });

    const [skills, setSkills] = useState(profile?.skills || []);
    const [newSkill, setNewSkill] = useState({ name: '', level: 60, category: 'technical' });
    const [analysis, setAnalysis] = useState(null);
    const [analysisError, setAnalysisError] = useState('');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    // Sync local form state when profile arrives asynchronously on refresh
    useEffect(() => {
        if (profile) {
            setFormData({
                currentRole: profile.currentRole || '',
                targetRole: profile.targetRole || '',
                yearsOfExperience: profile.yearsOfExperience || 0,
                industry: profile.industry || '',
                preferredWorkStyle: profile.preferredWorkStyle || 'flexible'
            });
            setSkills(profile.skills || []);
        }
    }, [profile]);

    const addSkill = async () => {
        const trimmed = newSkill.name.trim();
        if (!trimmed) return;
        if (skills.find((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
            toast.error(`${trimmed} is already in your skill list`);
            return;
        }

        const updatedSkills = [
            ...skills,
            { name: trimmed, level: newSkill.level, category: newSkill.category }
        ];
        setSkills(updatedSkills);
        setNewSkill({ name: '', level: 60, category: 'technical' });

        try {
            await profileAPI.updateSkills(updatedSkills);
            triggerRefresh('skills');
            triggerRefresh('goals');
            triggerRefresh('profile');
        } catch (error) {
            console.error('Failed to add skill:', error);
            toast.error('Failed to save skill');
        }
    };

    const removeSkill = async (index) => {
        const prevSkills = skills;
        const updatedSkills = skills.filter((_, i) => i !== index);
        setSkills(updatedSkills);

        try {
            await profileAPI.updateSkills(updatedSkills);
            triggerRefresh('skills');
        } catch (error) {
            console.error('Failed to remove skill:', error);
            setSkills(prevSkills);
            toast.error('Failed to remove skill');
        }
    };

    const addQuickSkill = async (skillName) => {
        if (skills.find((s) => s.name.toLowerCase() === skillName.toLowerCase())) return;

        const updatedSkills = [
            ...skills,
            { name: skillName, level: newSkill.level, category: 'technical' }
        ];
        setSkills(updatedSkills);

        try {
            await profileAPI.updateSkills(updatedSkills);
            triggerRefresh('skills');
            triggerRefresh('goals');
            triggerRefresh('profile');
        } catch (error) {
            console.error('Failed to add quick skill:', error);
            toast.error('Failed to save skill');
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setSaved(false);
        try {
            await updateProfile(formData);
            await profileAPI.updateSkills(skills);
            await refreshProfile();
            triggerRefresh('skills');
            triggerRefresh('profile');
            setSaved(true);
            toast.success('Profile saved');
            setTimeout(() => setSaved(false), 2500);
            return true;
        } catch (error) {
            console.error('Save failed:', error);
            toast.error('Failed to save profile');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const handleAnalyze = async () => {
        setAnalysisError('');
        const ok = await handleSave();
        if (!ok) return;

        setAnalyzing(true);
        try {
            const result = await analyzeSkills();
            if (result?.success && result?.data) {
                setAnalysis(result);
                await refreshProfile();
                toast.success('Skill analysis complete');
            } else {
                const msg = result?.error || 'Could not generate skill analysis right now. Please try again.';
                setAnalysisError(msg);
                toast.error(msg);
            }
        } catch (error) {
            const msg = error.response?.data?.message || 'Skill analysis failed. Please try again.';
            setAnalysisError(msg);
            toast.error(msg);
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
            <Navbar />

            <main className="flex-1 pt-24 pb-14 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <p className="caption mb-1 text-[var(--color-primary)]">Skill Diagnostics</p>
                        <h1 className="heading-2 mb-1">Skill Assessment</h1>
                        <p className="body">
                            Keep your role details and skill ratings current to generate accurate gap diagnostics.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Career Profile Form */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Career Profile</CardTitle>
                                <CardDescription>Current role, target trajectory, and preferred work style</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Current Role"
                                        placeholder="e.g., Full-Stack Engineer"
                                        value={formData.currentRole}
                                        onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                                    />
                                    <Input
                                        label="Target Role"
                                        placeholder="e.g., Senior Staff Engineer"
                                        value={formData.targetRole}
                                        onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                                    />
                                </div>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <Input
                                        label="Experience (Years)"
                                        type="number"
                                        min="0"
                                        max="50"
                                        value={formData.yearsOfExperience}
                                        onChange={(e) => setFormData({ ...formData, yearsOfExperience: parseInt(e.target.value, 10) || 0 })}
                                    />
                                    <Input
                                        label="Industry"
                                        placeholder="e.g., Cloud & SaaS"
                                        value={formData.industry}
                                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                    />
                                    <Select
                                        label="Work Style"
                                        options={workStyles}
                                        value={formData.preferredWorkStyle}
                                        onChange={(e) => setFormData({ ...formData, preferredWorkStyle: e.target.value })}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Skills Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Your Skills</CardTitle>
                                <CardDescription>Add competencies and adjust your proficiency sliders</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                                    <div className="sm:col-span-5">
                                        <Input
                                            label="Add Skill"
                                            placeholder="e.g., TypeScript"
                                            value={newSkill.name}
                                            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                        />
                                    </div>
                                    <div className="sm:col-span-3">
                                        <label className="block body-small font-medium mb-2 text-[var(--color-text-primary)]">
                                            Level: {newSkill.level}%
                                        </label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={newSkill.level}
                                            onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value, 10) })}
                                            className="w-full h-10 accent-[var(--color-primary)] cursor-pointer"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <Select
                                            label="Category"
                                            options={skillCategories}
                                            value={newSkill.category}
                                            onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <Button onClick={addSkill} icon={Plus} className="w-full">
                                            Add
                                        </Button>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-[var(--color-text-tertiary)] mb-2.5">Quick add:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {popularSkills.map((skill) => {
                                            const exists = Boolean(skills.find((s) => s.name.toLowerCase() === skill.toLowerCase()));
                                            return (
                                                <button
                                                    key={skill}
                                                    type="button"
                                                    onClick={() => addQuickSkill(skill)}
                                                    disabled={exists}
                                                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-lighter)] hover:text-[var(--color-primary-dark)] transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                                                >
                                                    + {skill}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {skills.length > 0 && (
                                    <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-[var(--color-border-primary)]">
                                        {skills.map((skill, index) => (
                                            <div
                                                key={`${skill.name}-${index}`}
                                                className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]"
                                            >
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between gap-2 mb-2">
                                                        <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
                                                            {skill.name}
                                                        </span>
                                                        <div className="flex items-center gap-1.5 shrink-0">
                                                            <span className={`text-xs font-bold ${getSkillLevelColor(skill.level)}`}>
                                                                {skill.level}%
                                                            </span>
                                                            <span className={`px-2 py-0.5 rounded text-[11px] font-medium text-white ${getSkillLevelBadge(skill.level).color}`}>
                                                                {getSkillLevelBadge(skill.level).text}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <input
                                                        type="range"
                                                        min="0"
                                                        max="100"
                                                        value={skill.level}
                                                        onChange={(e) => {
                                                            const next = [...skills];
                                                            next[index] = { ...next[index], level: parseInt(e.target.value, 10) };
                                                            setSkills(next);
                                                        }}
                                                        className="w-full h-2 accent-[var(--color-primary)] cursor-pointer"
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeSkill(index)}
                                                    aria-label={`Remove ${skill.name}`}
                                                    className="p-1.5 rounded-lg text-[var(--color-text-tertiary)] hover:text-[var(--color-error)] hover:bg-[var(--color-error-light)] transition-colors shrink-0"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Clean Non-Overlapping Action Bar */}
                        <div className="card p-4 flex flex-col sm:flex-row gap-3">
                            <Button
                                variant="secondary"
                                onClick={handleSave}
                                loading={saving}
                                icon={saved ? CheckCircle : Save}
                                className="flex-1"
                            >
                                {saved ? 'Saved' : 'Save Progress'}
                            </Button>
                            <Button
                                onClick={handleAnalyze}
                                loading={analyzing}
                                icon={Sparkles}
                                className="flex-1"
                            >
                                {analyzing ? 'Analyzing Profile...' : 'Analyze Profile'}
                            </Button>
                        </div>

                        {analysisError && (
                            <div role="alert" className="flex items-start gap-3 p-4 rounded-xl bg-[var(--color-error-light)] border border-[var(--color-error)]/30">
                                <AlertCircle className="w-5 h-5 text-[var(--color-error)] shrink-0 mt-0.5" />
                                <p className="text-sm text-[var(--color-error)] font-medium">{analysisError}</p>
                            </div>
                        )}

                        {/* Analysis Results */}
                        {analysis?.success && analysis?.data && (
                            <Card className="border-[var(--color-primary)]/35">
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
                                        <CardTitle>Skill Readiness Report</CardTitle>
                                    </div>
                                    <CardDescription>Calibrated for your target role</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="text-center p-6 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                                        <p className="font-serif text-5xl font-bold text-[var(--color-primary)] mb-1">
                                            {analysis.data.overallScore}
                                        </p>
                                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-tertiary)]">
                                            Career Readiness Score (out of 100)
                                        </p>
                                    </div>

                                    <p className="body text-[var(--color-text-primary)]">{analysis.data.summary}</p>

                                    {analysis.data.skillGaps?.length > 0 && (
                                        <div>
                                            <h3 className="heading-4 mb-3">Priority Skill Gaps</h3>
                                            <div className="space-y-3">
                                                {analysis.data.skillGaps.map((gap, i) => (
                                                    <div key={i} className="p-4 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-primary)]">
                                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                                            <span className="font-semibold text-[var(--color-text-primary)]">{gap.skill}</span>
                                                            <span className={`badge ${gap.priority === 'high' ? 'badge-error' : gap.priority === 'medium' ? 'badge-warning' : 'badge-success'}`}>
                                                                {gap.priority} priority
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-xs text-[var(--color-text-tertiary)] mb-2">
                                                            <span>Current: {gap.currentLevel}%</span>
                                                            <ChevronRight className="w-3.5 h-3.5" />
                                                            <span>Target: {gap.requiredLevel}%</span>
                                                        </div>
                                                        <p className="body-small">{gap.recommendation}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {analysis.data.actionItems?.length > 0 && (
                                        <div>
                                            <h3 className="heading-4 mb-3">Recommended Next Actions</h3>
                                            <div className="space-y-2">
                                                {analysis.data.actionItems.map((item, i) => (
                                                    <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border-secondary)]">
                                                        <CheckCircle className="w-4 h-4 text-[var(--color-success)] mt-0.5 shrink-0" />
                                                        <div>
                                                            <p className="text-sm font-medium text-[var(--color-text-primary)]">{item.action}</p>
                                                            <p className="text-xs text-[var(--color-text-tertiary)] mt-0.5">{item.timeframe}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
