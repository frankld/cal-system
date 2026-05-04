export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  initials?: string;
  src?: string;
  alt?: string;
}

const sizeClasses: Record<string, string> = {
  sm: 'w-8 h-8 text-caption',
  md: 'w-10 h-10 text-ui',
  lg: 'w-14 h-14 text-body',
};

export function Avatar({
  size = 'md',
  initials,
  src,
  alt = '',
  className = '',
  ...props
}: AvatarProps) {
  if (src) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full overflow-hidden bg-brand-magenta ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-brand-magenta text-text-on-brand font-body font-bold ${sizeClasses[size]} transition-colors duration-base ease-snappy ${className}`}
      {...props}
    >
      {initials?.toUpperCase() ?? ''}
    </span>
  );
}