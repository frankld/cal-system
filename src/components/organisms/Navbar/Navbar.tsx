'use client';

import { Button } from '../../atoms/Button';

export interface NavbarProps {
  brand?: string;
  links?: { label: string; href: string }[];
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function Navbar({
  brand = 'Design System',
  links = [],
  darkMode = false,
  onToggleDarkMode,
}: NavbarProps) {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 bg-brand-purple-dark text-text-on-brand transition-colors duration-slow ease-smooth">
      <span className="font-headline text-h2 font-bold text-text-on-brand">
        {brand}
      </span>
      <div className="flex items-center gap-6">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-body text-ui text-text-on-brand/80 hover:text-text-on-brand transition-colors duration-base ease-snappy"
          >
            {link.label}
          </a>
        ))}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleDarkMode}
          className="!text-text-on-border hover:!bg-brand-purple-mid/30"
        >
          {darkMode ? '☀ Light' : '☾ Dark'}
        </Button>
      </div>
    </nav>
  );
}