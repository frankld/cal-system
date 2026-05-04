import { Avatar } from '../../atoms/Avatar';

export interface AvatarOption {
  id: string;
  initials?: string;
  src?: string;
  alt?: string;
  label: string;
}

export interface AvatarSelectProps {
  options: AvatarOption[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarSelect({
  options,
  selectedId,
  onSelect,
  size = 'md',
}: AvatarSelectProps) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Avatar selection">
      {options.map((option) => {
        const isSelected = option.id === selectedId;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect?.(option.id)}
            aria-pressed={isSelected}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors duration-base ease-snappy border-2 ${
              isSelected
                ? 'border-brand-magenta bg-brand-pink-light'
                : 'border-transparent hover:bg-brand-pink-light'
            }`}
          >
            <Avatar
              size={size}
              initials={option.initials}
              src={option.src}
              alt={option.alt ?? option.label}
            />
            <span className="font-body text-caption text-text-secondary">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}