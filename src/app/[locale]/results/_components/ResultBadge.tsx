import { cn } from "@/lib/utils";

export interface ResultBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function ResultBadge({ children, className }: ResultBadgeProps) {
  return (
    <span
      className={cn(
        "bg-primary/80 text-background border-border inline-flex h-8 w-16 flex-shrink-0 items-center justify-center rounded-md border px-3 text-lg font-bold shadow-sm sm:h-10 sm:w-20 sm:text-2xl",
        className,
      )}
    >
      {children}
    </span>
  );
}
