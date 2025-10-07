"use client";

import { GearIcon } from "@radix-ui/react-icons";
import { useTranslations } from "next-intl";

export default function LoadingPage() {
  const t = useTranslations("Loading");
  return (
    <div className="flex flex-col items-center justify-center">
      <GearIcon className="animate-spi text-foreground h-6 w-6" />
      <p className="font-podkova text-foreground text-lg font-bold">
        {" "}
        {t("title")}
      </p>
    </div>
  );
}
