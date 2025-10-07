"use client";

import { useToast } from "@/components/ui/Toast/Toast";
import type { Question } from "@/types/quiz";
import { useAnswersStore } from "@/stores/answersStore";
import { useTranslations } from "next-intl";

export const useQuizLogic = (questions: Question[]) => {
  const { answers, resetAnswers, fillRandom } = useAnswersStore();
  const t = useTranslations("Quiz");
  const toast = useToast();

  const checkFilled = () =>
    questions.every((q) =>
      answers.some((a) => a.questionId === q.id && a.value !== undefined),
    );

  const handleCancel = () => {
    if (!checkFilled()) {
      toast(t("toast.error"), t("toast.error_message"));
      return { confirmed: false };
    }
    return { confirmed: true };
  };

  const handleSubmit = () => {
    if (!checkFilled()) {
      toast(t("toast.error"), t("toast.error_message"));
      return { confirmed: false };
    }
    return { confirmed: true, data: answers };
  };

  return {
    answers,
    fillRandom,
    resetAnswers,
    handleCancel,
    handleSubmit,
  };
};
