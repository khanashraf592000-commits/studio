import { Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold text-foreground font-headline", className)}>
      <Crown className="size-7 text-primary" />
      <span>KING TRADERS Hub</span>
    </div>
  );
}
