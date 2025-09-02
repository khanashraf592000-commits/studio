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
            <linearGradient id="blue-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
          </defs>

          {/* Crown */}
          <path d="M5 25L25 55L65 20L105 55L125 25L95 45L65 5L35 45L5 25Z" fill="url(#gold-gradient)" stroke="#ca8a04" strokeWidth="3" strokeLinejoin="round"/>
          <circle cx="25" cy="20" r="8" fill="url(#blue-gradient)" />
          <circle cx="65" cy="15" r="8" fill="url(#blue-gradient)" />
          <circle cx="105" cy="20" r="8" fill="url(#blue-gradient)" />

          {/* KT */}
          <path d="M35 60 L35 110 L55 110 L55 90 L75 110 L95 110 L65 85 L95 60 L75 60 L55 80 L55 60 Z" className="fill-current text-primary-foreground group-hover:text-accent transition-colors" />
        </svg>
      </div>

      {showText && <div className="flex flex-col -space-y-1">
        <span className="text-xl uppercase tracking-wide">KING TRADERS</span>
        <span className="text-xs font-normal text-amber-400 uppercase tracking-widest">EST. 2023</span>
      </div>}
    </div>
  );
}
