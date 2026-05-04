export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<string, string> = {
  primary: 'bg-brand-magenta text-text-on-brand hover:brightness-110',
  secondary: 'bg-surface text-text-primary border border-border hover:bg-surface-alt',
  ghost: 'bg-transparent text-text-primary hover:bg-surface-alt',
};

const sizeClasses: Record<string, string> = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-base px-6 py-3',
  lg: 'text-lg px-8 py-4',
};

export function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${variantClasses[variant]} ${sizeClasses[size]} font-headline font-bold rounded-sm transition-colors duration-base ease-snappy ${className}`}
      {...props}
    >
      {children}
      {arrow && ' →'}
    </button>
  );
}