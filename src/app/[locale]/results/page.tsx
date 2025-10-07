"use client";

import { useAnswersStore } from "@/stores/answersStore";
import { useResultsData } from "@/hooks/useResultsData";
import { ResultsView } from "@/app/[locale]/results/ResultsView";
import { redirect } from "next/navigation";

export default function ResultsPage() {
  const answers = useAnswersStore((state) => state.answers);

  if (answers.length === 0) {
    redirect("/quiz");
  }

  const { chartData, textResults } = useResultsData(answers);

  return <ResultsView chartData={chartData} textResults={textResults} />;
}
