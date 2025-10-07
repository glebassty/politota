"use client";

import { Separator } from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  title?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  hideSeparator?: boolean;
}

export function InfoCard({
  title,
  subtitle,
  rightSlot,
  children,
  className,
  hideSeparator = false,
}: InfoCardProps) {
  return (
    <div
      className={cn(
        "border-border bg-card rounded-lg border p-4 shadow-sm sm:p-5 lg:p-6",
        className,
      )}
    >
      {(title ?? rightSlot) && (
        <div className="flex items-center justify-between">
          {title && (
            <h2 className="font-podkova text-foreground text-lg font-bold sm:text-xl">
              {title}
              {subtitle && (
                <>
                  :<br />
                  {subtitle}
                </>
              )}
            </h2>
          )}
          {rightSlot}
        </div>
      )}

      {!hideSeparator && title && (
        <Separator decorative className="bg-border my-3 h-px sm:my-4" />
      )}

      {children}
    </div>
  );
}
