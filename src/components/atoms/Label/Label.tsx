export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export function Label({ className = '', children, ...props }: LabelProps) {
  return (
    <label
      className={`font-body text-ui-strong font-medium text-text-primary ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}