import React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "destructive" | "reset" | "outlined";
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className,
  ...props
}) => {
  return (
    <button
      className={cn(
        "font-podkova focus-visible:ring-ring ring-offset-background cursor-pointer rounded-md px-3 py-1.5 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5",
        variant === "primary" &&
          "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "secondary" &&
          "border-border bg-secondary text-secondary-foreground hover:bg-secondary/80 border",
        variant === "destructive" &&
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        variant === "outlined" &&
          "border-border text-foreground hover:bg-muted border bg-transparent",
        variant === "reset" &&
          "hover:bg-muted border-destructive text-destructive border bg-transparent",
        className,
      )}
      {...props}
    />
  );
};
