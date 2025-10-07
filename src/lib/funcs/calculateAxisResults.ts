import type { Answer } from "@/types/results";
import type { Axis, Question } from "@/types/quiz";

export function calculateAxisResults(
  axes: Axis[],
  questions: Question[],
  answers: Answer[],
): { axisId: number; axisName: string; value: number }[] {
  return axes.map((axis) => {
    const axisQuestions = questions.filter((q) => q.axisId === axis.id);
    const axisAnswers = answers.filter((a) => a.axisId === axis.id);

    const pairMap: Record<number, number[]> = {};

    axisAnswers.forEach((answer) => {
      const q = axisQuestions.find((qq) => qq.id === answer.questionId);

      if (!q) {
        return;
      }

      let mapped = 0;
      if (q.position === "left") {
        mapped = -100 + (answer.value / 10) * 200;
      } else {
        mapped = 100 - (answer.value / 10) * 200;
      }

      const key = q.pairId ?? q.id;
      pairMap[key] ??= [];
      pairMap[key].push(mapped);
    });

    const normalizedValues = Object.values(pairMap).map(
      (values) => values.reduce((a, b) => a + b, 0) / values.length,
    );

    const axisValue =
      normalizedValues.reduce((a, b) => a + b, 0) /
      (normalizedValues.length || 1);

    return {
      axisId: axis.id,
      axisName: axis.name_ru,
      value: Math.round(axisValue),
    };
  });
}
