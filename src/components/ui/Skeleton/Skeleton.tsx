"use client";

import { cn } from "@/lib/utils";

import { GearIcon } from "@radix-ui/react-icons";
import { useTranslations } from "next-intl";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  const t = useTranslations("Loading");

  return (
    <div
      className={cn(
        "bg-muted/70 relative flex animate-pulse items-center justify-center rounded-lg",
        className,
      )}
    >
      <div className="text-muted-foreground absolute inset-0 flex flex-col items-center justify-center gap-2">
        <GearIcon className="h-6 w-6 animate-spin" />
        <p className="font-podkova text-lg font-bold">{t("title")}</p>
      </div>
    </div>
  );
}
