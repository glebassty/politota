"use client";

import { QuizSlider } from "@/app/[locale]/quiz/_components/QuizSlider";
import {
  ConfirmDialog,
  type ConfirmDialogProps,
} from "@/components/ui/ConfirmDialog/ConfirmDialog";
import type { Question } from "@/types/quiz";
import { Button } from "@/components/ui/Button/Button";
import { useTranslations } from "next-intl";

interface QuizViewProps {
  questions: Question[];
  dialog: ConfirmDialogProps;
  onAutoFill: () => void;
  onCancel: () => void;
  onSubmit: () => void;
}

export function QuizView({
  questions,
  dialog,
  onAutoFill,
  onCancel,
  onSubmit,
}: QuizViewProps) {
  const t = useTranslations("Quiz");
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <h1 className="font-podkova text-foreground text-2xl font-bold sm:text-3xl lg:text-4xl">
        {t("header.title")}
      </h1>

      <div className="font-roboto flex justify-between gap-2 font-normal sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <p className="sm:text-md text-sm md:text-lg">
          {t("header.subtitle")} : {questions.length}
        </p>
        <p className="sm:text-md text-sm md:text-lg">{t("header.time")}</p>
      </div>

      {questions.map((q) => (
        <div
          key={q.id}
          className="border-border bg-card rounded-lg border p-4 shadow-sm"
        >
          <QuizSlider question={q} />
        </div>
      ))}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          onClick={onAutoFill}
          variant="outlined"
          className="w-full sm:w-auto"
        >
          {t("buttons.auto")}
        </Button>
        <Button onClick={onCancel} variant="reset" className="w-full sm:w-auto">
          {t("buttons.skip")}
        </Button>
        <Button
          onClick={onSubmit}
          variant="primary"
          className="w-full sm:w-auto"
        >
          {t("buttons.send")}
        </Button>
      </div>

      <ConfirmDialog
        open={dialog.open}
        onCancel={dialog.onCancel}
        onConfirm={dialog.onConfirm}
        message={dialog.message}
      />
    </div>
  );
}
