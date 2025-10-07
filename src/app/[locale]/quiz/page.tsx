"use client";

import { useRouter } from "next/navigation";
import { useQuizLogic } from "@/hooks/useQuizLogic";
import { useDialogHandlers } from "@/hooks/useDialogHandlers";
import { QUESTIONS } from "@/lib/constants/questions";
import { QuizView } from "@/app/[locale]/quiz/QuizView";
import { shuffleArray } from "@/lib/funcs/shuffleArray";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function QuizPage() {
  const t = useTranslations("ConfirmDialog");
  const [shuffledQuestions, setShuffledQuestions] = useState(QUESTIONS);

  useEffect(() => {
    setShuffledQuestions(shuffleArray(QUESTIONS));
  }, []);

  const { fillRandom, handleCancel, handleSubmit, resetAnswers } =
    useQuizLogic(shuffledQuestions);
  const { open, setOpen, type, openDialog } = useDialogHandlers();

  const router = useRouter();

  const onAutoFill = () => fillRandom(shuffledQuestions);

  const onCancel = () => {
    const { confirmed } = handleCancel();
    if (confirmed) openDialog("cancel");
  };

  const onSubmit = () => {
    const { confirmed } = handleSubmit();
    if (confirmed) openDialog("submit");
  };

  const onDialogConfirm = () => {
    if (type === "cancel") {
      resetAnswers();
    }
    if (type === "submit") {
      router.push("/results");
    }
    setOpen(false);
  };

  const onDialogCancel = () => setOpen(false);

  const dialogMessage =
    type === "cancel" ? t("description_cancel") : t("description_ok");

  return (
    <QuizView
      questions={shuffledQuestions}
      dialog={{
        open,
        onConfirm: onDialogConfirm,
        onCancel: onDialogCancel,
        message: dialogMessage,
      }}
      onAutoFill={onAutoFill}
      onCancel={onCancel}
      onSubmit={onSubmit}
    />
  );
}
