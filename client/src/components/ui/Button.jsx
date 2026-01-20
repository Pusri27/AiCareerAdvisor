export default function Button({
    children,
    variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
    size = 'md', // 'sm' | 'md' | 'lg'
    icon: Icon,
    iconPosition = 'left',
    className = '',
    disabled = false,
    loading = false,
    ...props
}) {
    const variantClasses = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        outline: 'btn-outline',
        ghost: 'btn-ghost'
    };

    const sizeClasses = {
        sm: 'btn-small',
        md: '',
        lg: 'btn-large'
    };

    const baseClass = `btn ${variantClasses[variant] || variantClasses.primary}`;
    const sizeClass = sizeClasses[size] || '';

    return (
        <button
            className={`${baseClass} ${sizeClass} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" />}
            {loading ? 'Loading...' : children}
            {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" />}
        </button>
    );
}
