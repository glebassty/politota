"use client";

import { Button } from "@/components/ui/Button/Button";
import { useTranslations } from "next-intl";

export default function NotFoundPage() {
  const t = useTranslations("NotFound");

  return (
    <div className="font-podkova text-foreground flex flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
        {t("title")}
      </h1>
      <p className="text-muted-foreground max-w-md text-base sm:text-lg">
        {t("description")}
      </p>
      <Button onClick={() => window.history.back()} variant="secondary">
        {t("backButton")}
      </Button>
    </div>
  );
}
