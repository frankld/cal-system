export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Card({
  children,
  footer,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-surface rounded-lg max-w-[640px] mx-auto transition-colors duration-slow ease-smooth ${className}`}
      {...props}
    >
      <div className="p-8 flex flex-col gap-6">
        {children}
      </div>
      {footer && (
        <div className="border-t border-border px-8 py-4 flex items-center justify-between">
          {footer}
        </div>
      )}
    </div>
  );
}

export interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardSection({ children, className = '', ...props }: CardSectionProps) {
  return (
    <div
      className={`border-t border-border pt-6 first:border-t-0 first:pt-0 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CardSectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function CardSectionLabel({ children, className = '', ...props }: CardSectionLabelProps) {
  return (
    <span
      className={`font-body text-caption font-medium text-text-secondary uppercase tracking-widest ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}