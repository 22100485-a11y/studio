import { SpotStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: SpotStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isAvailable = status === 'available';
  
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset",
      isAvailable 
        ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20" 
        : "bg-slate-50 text-slate-700 ring-slate-600/20",
      className
    )}>
      <span className={cn(
        "mr-1.5 h-1.5 w-1.5 rounded-full",
        isAvailable ? "bg-emerald-600" : "bg-slate-400"
      )} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}