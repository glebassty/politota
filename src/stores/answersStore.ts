import { create } from "zustand";
import { persist } from "zustand/middleware";

type Answer = {
  questionId: number;
  axisId: number;
  value: number;
};

type AnswersState = {
  answers: Answer[];
  setAnswer: (questionId: number, axisId: number, value: number) => void;
  resetAnswers: () => void;
  fillRandom: (questions: { id: number; axisId: number }[]) => void;
};

export const useAnswersStore = create<AnswersState>()(
  persist(
    (set) => ({
      answers: [],

      setAnswer: (questionId, axisId, value) =>
        set((state) => {
          const exists = state.answers.find((a) => a.questionId === questionId);
          if (exists) {
            return {
              answers: state.answers.map((a) =>
                a.questionId === questionId ? { ...a, value } : a,
              ),
            };
          }
          return { answers: [...state.answers, { questionId, axisId, value }] };
        }),

      resetAnswers: () => set({ answers: [] }),

      fillRandom: (questions) =>
        set(() => ({
          answers: questions.map((q) => ({
            questionId: q.id,
            axisId: q.axisId,
            value: Math.floor(Math.random() * 10) + 1,
          })),
        })),
    }),
    {
      name: "quiz-answers",
    },
  ),
);
