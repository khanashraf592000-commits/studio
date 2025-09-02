import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  showText?: boolean;
};

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 text-xl font-bold text-foreground font-headline", className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <rect width="40" height="40" rx="8" fill="hsl(var(--primary))"/>
        <path d="M11 11H29V15.5H22V28.5H18V15.5H11V11Z" fill="hsl(var(--primary-foreground))"/>
      </svg>

      {showText && <span className="text-primary uppercase">KING TRADERS Hub</span>}
    </div>
  );
}
