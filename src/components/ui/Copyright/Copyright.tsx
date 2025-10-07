"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export type CopyrightProps = {} & React.HTMLAttributes<HTMLDivElement>;

export const Copyright = ({ className }: CopyrightProps) => {
  const t = useTranslations("Footer");
  return (
    <p
      className={cn(
        "font-roboto text-muted-foreground text-center text-[10px] font-bold sm:text-base",
        className,
      )}
    >
      {t("copyright.title")}
      <br /> {t("copyright.description")}
    </p>
  );
};
