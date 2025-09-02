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
        height="28"
        viewBox="0 0 38 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <defs>
          <linearGradient id="gold-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" /> 
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
        <path
          d="M19 0L23.888 9.2749L34.1381 4.54929L31.6967 15.4296L37.9936 22.8457L26.5898 23.3601L25.022 34L19 26.5L12.978 34L11.4102 23.3601L0.0064373 22.8457L6.30335 15.4296L3.86193 4.54929L14.112 9.2749L19 0Z"
          fill="url(#gold-gradient)"
        />
        <path
          d="M26.6331 11.5546L24.8415 15.2831L28.1818 19.3553H21.0845L19.0001 23.3283L16.9157 19.3553H9.81836L13.1586 15.2831L11.367 11.5546L19.0001 15.4338L26.6331 11.5546Z"
          fill="#1E3A8A"
        />
        <path
          d="M19 18.0001L15.3475 25.0001L19 21.6868L22.6525 25.0001L19 18.0001Z"
          fill="#1E3A8A"
        />
      </svg>
      {showText && <span className="text-primary">KING TRADERS Hub</span>}
    </div>
  );
}
