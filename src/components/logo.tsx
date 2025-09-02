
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

      {showText && <div className="flex flex-col">
        <span className="text-xl uppercase tracking-wide text-primary">KING TRADER</span>
      </div>}
    </div>
  );
}
