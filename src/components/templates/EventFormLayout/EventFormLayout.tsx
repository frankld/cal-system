export interface EventFormLayoutProps {
  children: React.ReactNode;
}

export function EventFormLayout({ children }: EventFormLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-brand-purple-dark">
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-3/4 h-3/4 opacity-60"
        aria-hidden="true"
      >
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-brand-purple-mid transform rotate-12 origin-bottom-right translate-x-1/4" />
        <div className="absolute bottom-0 right-0 w-1/3 h-2/3 bg-brand-magenta/30 transform -rotate-6 origin-bottom-right translate-x-1/6" />
      </div>
      <div className="relative z-10 flex items-center justify-center min-h-screen p-8">
        {children}
      </div>
    </div>
  );
}