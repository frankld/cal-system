export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={textareaId} className="font-body text-ui-strong font-medium text-text-primary">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`w-full bg-surface border border-brand-pink-muted rounded-sm px-3.5 py-2.5 font-body text-ui text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-brand-pink-muted focus:ring-1 focus:ring-brand-magenta transition-colors duration-base ease-snappy min-h-20 resize-y ${error ? 'border-feedback-error' : ''} ${className}`}
        {...props}
      />
      {error && (
        <span className="font-body text-caption text-feedback-error">{error}</span>
      )}
    </div>
  );
}