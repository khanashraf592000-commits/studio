import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';

type LogoProps = {
  className?: string;
  showText?: boolean;
};

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 font-bold font-headline", className)}>
      <div className="bg-primary text-primary-foreground p-2 rounded-md">
        <Package className="h-6 w-6" />
      </div>

      {showText && <div className="flex flex-col -space-y-1">
        <span className="text-xl uppercase tracking-wide text-white">KING TRADER</span>
        <span className="text-lg font-bold text-primary uppercase tracking-wider">KIDS ZONE</span>
      </div>}
    </div>
  );
}
