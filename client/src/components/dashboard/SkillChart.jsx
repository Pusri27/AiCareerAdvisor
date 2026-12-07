import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

export default function SkillChart({ skills = [] }) {
    const chartData = skills.slice(0, 7).map((skill) => ({
        subject: skill.name.length > 11 ? `${skill.name.slice(0, 10)}…` : skill.name,
        fullName: skill.name,
        value: skill.level,
        fullMark: 100
    }));

    if (chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-sm text-[var(--color-text-tertiary)]">
                Add skills in Skill Assessment to visualize your radar.
            </div>
        );
    }

    return (
        <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="58%" margin={{ top: 10, right: 28, bottom: 10, left: 28 }} data={chartData}>
                    <PolarGrid stroke="#E4DDD2" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: '#4E4C47', fontSize: 11, fontWeight: 500 }}
                    />
                    <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        tick={{ fill: '#6F6B64', fontSize: 10 }}
                        axisLine={false}
                    />
                    <Tooltip
                        formatter={(val) => [`${val}%`, 'Proficiency']}
                        contentStyle={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E4DDD2',
                            borderRadius: '10px',
                            fontSize: '12px',
                            color: '#1F1E1C'
                        }}
                    />
                    <Radar
                        name="Proficiency"
                        dataKey="value"
                        stroke="#C85D3B"
                        fill="#C85D3B"
                        fillOpacity={0.22}
                        strokeWidth={2}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}
