import { Avatar } from '../../atoms/Avatar';

export interface UserNameInputProps {
  avatarInitials?: string;
  avatarSrc?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  label?: string;
}

export function UserNameInput({
  avatarInitials = '',
  avatarSrc,
  placeholder = 'Enter your name',
  value,
  onChange,
  id = 'user-name',
  label = 'Your name',
}: UserNameInputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="font-body text-ui-strong font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="flex items-end gap-2 border-b border-brand-pink-muted transition-colors duration-base ease-snappy focus-within:border-brand-magenta">
        <Avatar size="sm" initials={avatarInitials} src={avatarSrc} />
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 bg-transparent border-none outline-none font-body text-ui text-text-primary placeholder:text-text-secondary py-2"
        />
      </div>
    </div>
  );
}