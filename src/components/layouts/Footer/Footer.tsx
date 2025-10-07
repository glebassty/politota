import { Copyright } from "@/components/ui/Copyright/Copyright";
import { cn } from "@/lib/utils";

export type FooterProps = {} & React.HTMLAttributes<HTMLDivElement>;

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={cn("border-border border-t-4 py-4", className)}>
      <Copyright />
    </footer>
  );
};
