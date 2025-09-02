import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  showText?: boolean;
};

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 font-bold font-headline", className)}>
      <div className="relative h-10 w-10">
        <svg
          width="40"
          height="40"
          viewBox="0 0 130 115"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0"
        >
          {/* Crown */}
          <defs>
            <linearGradient id="gold-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Crown */}
          <path d="M5 25L25 55L65 20L105 55L125 25L95 45L65 5L35 45L5 25Z" fill="url(#gold-gradient)" stroke="#ca8a04" strokeWidth="3" strokeLinejoin="round"/>
          <circle cx="25" cy="20" r="8" fill="hsl(var(--primary))" />
          <circle cx="65" cy="15" r="8" fill="hsl(var(--primary))" />
          <circle cx="105" cy="20" r="8" fill="hsl(var(--primary))" />

          {/* KT */}
           <path d="M40 60 L40 110 L60 110 L60 90 L80 110 L100 110 L70 85 L100 60 L80 60 L60 80 L60 60 Z" className="fill-current text-primary-foreground group-hover:text-accent transition-colors" />

        </svg>
      </div>

      {showText && <div className="flex flex-col -space-y-1">
        <span className="text-xl uppercase tracking-wide text-white">KING TRADER</span>
        <span className="text-lg font-bold text-primary uppercase tracking-wider">KIDS ZONE</span>
      </div>}
    </div>
  );
}
