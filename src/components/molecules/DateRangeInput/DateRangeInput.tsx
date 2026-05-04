import { Input } from '../../atoms/Input';

export interface DateRangeInputProps {
  startLabel?: string;
  endLabel?: string;
  startPlaceholder?: string;
  endPlaceholder?: string;
  startValue?: string;
  endValue?: string;
  onStartChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEndChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  startId?: string;
  endId?: string;
}

export function DateRangeInput({
  startLabel = 'Start',
  endLabel = 'End',
  startPlaceholder = 'Start date',
  endPlaceholder = 'End date',
  startValue,
  endValue,
  onStartChange,
  onEndChange,
  startId,
  endId,
}: DateRangeInputProps) {
  return (
    <div className="flex items-end gap-3">
      <div className="flex flex-col gap-1 flex-1">
        <label htmlFor={startId ?? 'date-range-start'} className="font-body text-caption font-medium text-text-secondary">
          {startLabel}
        </label>
        <Input
          id={startId ?? 'date-range-start'}
          placeholder={startPlaceholder}
          value={startValue}
          onChange={onStartChange}
        />
      </div>
      <span className="text-text-secondary font-body text-ui pb-2.5">—</span>
      <div className="flex flex-col gap-1 flex-1">
        <label htmlFor={endId ?? 'date-range-end'} className="font-body text-caption font-medium text-text-secondary">
          {endLabel}
        </label>
        <Input
          id={endId ?? 'date-range-end'}
          placeholder={endPlaceholder}
          value={endValue}
          onChange={onEndChange}
        />
      </div>
    </div>
  );
}