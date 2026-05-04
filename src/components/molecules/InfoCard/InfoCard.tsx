export interface InfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  date: string;
  subValue?: string;
}

export function InfoCard({
  label,
  date,
  subValue,
  className = '',
  ...props
}: InfoCardProps) {
  return (
    <div
      className={`bg-brand-pink-muted rounded-md p-4 w-40 flex flex-col gap-1 transition-colors duration-base ease-snappy ${className}`}
      {...props}
    >
      <span className="font-body text-caption font-medium text-text-secondary uppercase tracking-wider">
        {label}
      </span>
      <span className="font-headline text-card-title font-bold text-text-primary leading-none">
        {date}
      </span>
      {subValue && (
        <span className="font-body text-ui text-text-secondary">
          {subValue}
        </span>
      )}
    </div>
  );
}