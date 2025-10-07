import { AXIS } from "@/lib/constants/axis";
import { QUESTIONS } from "@/lib/constants/questions";
import { RESULTS } from "@/lib/constants/results";
import { PERSONS, PERSONS_RESULTS } from "@/lib/constants/persons";
import { useAnswersStore } from "@/stores/answersStore";
import { useSelectedPersonStore } from "@/stores/selectedPersonStore";
import { calculateAxisResults } from "@/lib/funcs/calculateAxisResults";
import type { Answer, ChartDataItem, TextResultItem } from "@/types/results";
import { useLocale } from "next-intl";

export function useResultsData(externalAnswers?: Answer[]): {
  chartData: ChartDataItem[];
  textResults: TextResultItem[];
} {
  const storeAnswers = useAnswersStore((state) => state.answers);
  const locale = useLocale();
  const answers =
    externalAnswers && externalAnswers.length > 0
      ? externalAnswers
      : storeAnswers;

  const selectedPersonId = useSelectedPersonStore(
    (state) => state.selectedPersonId,
  );

  const rawResults = calculateAxisResults(AXIS, QUESTIONS, answers);

  const results = rawResults.map((res) => {
    const axis = AXIS.find((a) => a.id === res.axisId);
    return {
      ...res,
      axisShortName:
        locale === "ru"
          ? (axis?.shortName_ru ?? "")
          : (axis?.shortName_en ?? ""),
      axisName: locale === "ru" ? (axis?.name_ru ?? "") : (axis?.name_en ?? ""),
    };
  });

  let chartData: ChartDataItem[] = results.map((res) => ({
    axis: res.axisShortName,
    you: res.value,
  }));

  if (selectedPersonId !== null) {
    const person = PERSONS.find((p) => p.id === selectedPersonId);
    if (person) {
      chartData = AXIS.map((axis) => {
        const res = PERSONS_RESULTS.find(
          (r) => r.personId === person.id && r.axisId === axis.id,
        );
        return {
          axis: locale == "ru" ? axis.shortName_ru : axis.shortName_en,
          you: results.find((r) => r.axisId === axis.id)?.value ?? 0,
          person: res?.rate ?? 0,
        };
      });
    }
  }

  const textResults: TextResultItem[] = results.map((res) => {
    const match = RESULTS.find(
      (r) =>
        r.axisId === res.axisId &&
        res.value >= r.minRate &&
        res.value <= r.maxRate,
    );

    console.log(match, "match");
    return {
      axisName: res.axisName ?? "",
      axisShortName: res.axisShortName ?? "",
      rate: res.value,
      title:
        locale === "ru" ? (match?.title_ru ?? "") : (match?.title_en ?? ""),
      description:
        locale === "ru"
          ? (match?.description_ru ?? "")
          : (match?.description_en ?? ""),
    };
  });

  return { chartData, textResults };
}
