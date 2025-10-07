import type { Question } from "@/types/quiz";
import { useAnswersStore } from "@/stores/answersStore";
import * as Slider from "@radix-ui/react-slider";
import { useLocale, useTranslations } from "next-intl";

type QuizSliderProps = {
  question: Question;
};

export const QuizSlider = ({ question }: QuizSliderProps) => {
  const answers = useAnswersStore((state) => state.answers);
  const setAnswer = useAnswersStore((state) => state.setAnswer);

  const locale = useLocale();
  const t = useTranslations("Quiz");

  const currentAnswer = answers.find((a) => a.questionId === question.id);

  return (
    <div className="font-roboto space-y-3">
      <p className="text-base font-semibold sm:text-lg md:text-xl">
        {locale === "ru" ? question.text_ru : question.text_en}
      </p>

      <Slider.Root
        value={
          currentAnswer?.value !== undefined ? [currentAnswer.value] : undefined
        }
        defaultValue={[5]}
        min={1}
        max={10}
        step={1}
        onValueChange={(val: number[]) => {
          if (val[0] !== undefined) {
            setAnswer(question.id, question.axisId, val[0]);
          }
        }}
        className="relative flex h-5 w-full cursor-pointer touch-none items-center select-none"
      >
        <Slider.Track className="bg-muted relative h-2 grow rounded-full">
          {currentAnswer?.value !== undefined && (
            <Slider.Range className="bg-primary absolute h-full rounded-full transition-all" />
          )}
        </Slider.Track>

        <Slider.Thumb
          className={`block h-5 w-5 rounded-full transition-opacity duration-200 ${
            currentAnswer?.value !== undefined
              ? "bg-primary opacity-100"
              : "opacity-0"
          }`}
        />
      </Slider.Root>

      <p className="text-muted-foreground text-xs sm:text-sm">
        {currentAnswer?.value !== undefined
          ? `${t("slider.points")} ${currentAnswer.value}`
          : t("slider.no_answer")}
      </p>
    </div>
  );
};
