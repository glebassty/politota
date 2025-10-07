import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export type LogoProps = {} & React.HTMLAttributes<HTMLDivElement>;

export const Logo = ({ className }: LogoProps) => {
  const t = useTranslations("Logo");

  return (
    <p
      className={cn(
        "font-kelly text-foreground text-center text-4xl font-bold tracking-wide uppercase lg:text-6xl",
        className,
      )}
    >
      {t("title")}
    </p>
  );
};
