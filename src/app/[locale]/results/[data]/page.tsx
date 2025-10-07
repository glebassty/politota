"use client";

import { redirect, useParams } from "next/navigation";
import { useMemo } from "react";
import { useResultsData } from "@/hooks/useResultsData";
import { ResultsView } from "@/app/[locale]/results/ResultsView";
import type { Answer } from "@/types/results";

export default function SharedResultsPage() {
  const params = useParams();

  const decodedAnswers: Answer[] = useMemo(() => {
    if (!params?.data) return [];
    try {
      const decoded = JSON.parse(
        atob(decodeURIComponent(params.data as string)),
      ) as unknown;

      return Array.isArray(decoded) ? (decoded as Answer[]) : [];
    } catch (err) {
      console.error("Ошибка при декодировании данных:", err);
      return [];
    }
  }, [params?.data]);

  if (decodedAnswers.length === 0) {
    redirect("/quiz");
  }

  const { chartData, textResults } = useResultsData(decodedAnswers);

  return <ResultsView chartData={chartData} textResults={textResults} />;
}
