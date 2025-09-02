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
        <path d="M12 11H16V20L24 11H29L20 20.5L29 29H24L18 22V29H12V11Z" fill="hsl(var(--primary-foreground))"/>
      </svg>

      {showText && <span className="text-primary uppercase">KING TRADERS Hub</span>}
    </div>
  );
}
