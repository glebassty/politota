import { cn } from "@/lib/utils";
import React from "react";

type GradientBackgroundProps = {
  className?: string;
  children?: React.ReactNode;
};

export const GradientBackground = ({
  className,
  children,
}: GradientBackgroundProps) => {
  return (
    <div className={cn("relative h-full w-full", className)}>{children}</div>
  );
};
