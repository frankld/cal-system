export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'optional' | 'info' | 'success' | 'error' | 'warning';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

const variantClasses: Record<string, string> = {
  optional: 'text-brand-magenta',
  info: 'text-text-secondary bg-brand-pink-light',
  success: 'text-feedback-success bg-brand-pink-light',
  error: 'text-feedback-error bg-brand-pink-light',
  warning: 'text-feedback-warning bg-brand-pink-light',
};

const sizeClasses: Record<string, string> = {
  sm: 'text-caption px-1.5 py-0.5',
  md: 'text-ui px-2 py-0.5',
};

export function Badge({
  variant = 'optional',
  size = 'sm',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-block font-body font-normal ${variantClasses[variant]} ${sizeClasses[size]} rounded-sm transition-colors duration-fast ease-snappy ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}