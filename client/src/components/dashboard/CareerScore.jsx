import { motion } from 'framer-motion';

export default function CareerScore({ score = 0, size = 'lg' }) {
    const sizes = {
        sm: { container: 'w-28 h-28', text: 'text-2xl', label: 'text-[11px]' },
        md: { container: 'w-36 h-36', text: 'text-3xl', label: 'text-xs' },
        lg: { container: 'w-44 h-44', text: 'text-4xl', label: 'text-xs' }
    };

    const { container, text, label } = sizes[size] || sizes.lg;
    const clampedScore = Math.max(0, Math.min(100, Number(score) || 0));

    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    const progress = ((100 - clampedScore) / 100) * circumference;

    const getPalette = (value) => {
        if (value >= 80) return { stroke: '#2F6F58', status: 'Strong Fit' };
        if (value >= 60) return { stroke: '#C85D3B', status: 'Advancing' };
        if (value >= 40) return { stroke: '#B57B24', status: 'Developing' };
        return { stroke: '#B93A2B', status: 'Getting Started' };
    };

    const { stroke, status } = getPalette(clampedScore);

    return (
        <div className="flex flex-col items-center">
            <div className={`relative ${container} flex items-center justify-center`}>
                <svg className="absolute inset-0 -rotate-90 w-full h-full" viewBox="0 0 100 100">
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#E4DDD2"
                        strokeWidth="8"
                    />
                    <motion.circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={stroke}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: progress }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                </svg>

                <div className="relative text-center px-2">
                    <span className={`${text} font-serif font-bold text-[var(--color-text-primary)] block leading-none`}>
                        {clampedScore}
                    </span>
                    <p className={`${label} font-medium text-[var(--color-text-tertiary)] mt-1.5`}>
                        {status}
                    </p>
                </div>
            </div>
        </div>
    );
}
