import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

function CustomRadarTick({ payload, x, y, textAnchor }) {
    const words = String(payload?.value || '').split(' ');
    const lines = words.length > 1
        ? [words[0], words.slice(1).join(' ')]
        : [payload?.value || ''];

    return (
        <text
            x={x}
            y={y}
            textAnchor={textAnchor}
            fill="#4E4C47"
            fontSize={10}
            fontWeight={500}
        >
            {lines.map((line, i) => (
                <tspan key={i} x={x} dy={i === 0 ? 3 : 12}>
                    {line}
                </tspan>
            ))}
        </text>
    );
}

export default function SkillChart({ skills = [] }) {
    const chartData = skills.slice(0, 7).map((skill) => ({
        subject: skill.name,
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
                <RadarChart cx="50%" cy="50%" outerRadius="50%" margin={{ top: 14, right: 44, bottom: 14, left: 44 }} data={chartData}>
                    <PolarGrid stroke="#E4DDD2" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={<CustomRadarTick />}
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
