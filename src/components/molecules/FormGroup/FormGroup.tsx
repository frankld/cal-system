import { Input } from '../../atoms/Input';
import { Label } from '../../atoms/Label';
import { Badge } from '../../atoms/Badge';

export interface FormGroupProps {
  label: string;
  optional?: boolean;
  error?: string;
  id?: string;
  children?: React.ReactNode;
}

export function FormGroup({
  label,
  optional = false,
  error,
  id,
  children,
}: FormGroupProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Label htmlFor={fieldId}>{label}</Label>
        {optional && <Badge variant="optional">Optional</Badge>}
      </div>
      {children ?? <Input id={fieldId} error={error} />}
    </div>
  );
}