"use client";

import { useAnswersStore } from "@/stores/answersStore";
import { Button } from "../Button/Button";
import { useToast } from "@/components/ui/Toast/Toast";
import { useTranslations } from "next-intl";

export function ShareButton() {
  const answers = useAnswersStore((state) => state.answers);
  const toast = useToast();

  const t = useTranslations("ShareButton");

  const handleShare = async () => {
    try {
      const encoded = encodeURIComponent(btoa(JSON.stringify(answers)));
      const shareUrl = `${window.location.origin}/results/${encoded}`;
      await navigator.clipboard.writeText(shareUrl);
      toast(t("toast.success"), t("toast.success_message"));
    } catch (err) {
      console.error(t("toast.error_message"), err);
      toast(t("toast.error"), t("toast.error_message"));
    }
  };

  return (
    <Button onClick={handleShare} variant="primary">
      {t("share")}
    </Button>
  );
}
