"use client";

import { Button } from "@/components/ui/Button/Button";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function ErrorPage({
  error,
}: {
  error: Error;
  reset: () => void;
}) {
  const t = useTranslations("ErrorPage");

  useEffect(() => {
    console.error("Ошибка страницы:", error);
  }, [error]);

  return (
    <div className="font-podkova text-foreground flex flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-destructive text-3xl font-bold sm:text-4xl md:text-5xl">
        {t("title")}
      </h1>
      <p className="text-muted-foreground max-w-md text-base sm:text-lg">
        {t("description")}
      </p>
      <p className="text-muted-foreground max-w-md text-sm">{error.message}</p>
      <Button onClick={() => window.history.back()} variant="secondary">
        {t("backButton")}
      </Button>
    </div>
  );
}
