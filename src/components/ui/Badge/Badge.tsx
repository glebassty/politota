import { cn } from "@/lib/utils";

export type BadgeProps = {
  time: string;
  sourse: string;
} & React.HTMLAttributes<HTMLDivElement>;

export const Badge = ({ time, sourse, className }: BadgeProps) => {
  return (
    <div
      className={cn(
        "font-roboto flex items-center gap-7 text-[8px] font-normal sm:gap-4 sm:text-xs",
        className,
      )}
    >
      <p>{time}</p>
      <p>{sourse}</p>
    </div>
  );
};
