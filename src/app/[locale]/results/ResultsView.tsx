"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/Chart/Chart";
import { PersonSelect } from "@/components/ui/PersonSelect/PersonSelect";
import { ShareButton } from "@/components/ui/ShareButton/ShareButton";
import { ResultBadge } from "@/app/[locale]/results/_components/ResultBadge";
import type { ChartDataItem, TextResultItem } from "@/types/results";
import { CustomTick } from "./_components/CustomTick";
import { useTranslations } from "next-intl";
import { InfoCard } from "@/components/cards/InfoCard/InfoCard";

export function ResultsView({
  chartData,
  textResults,
}: {
  chartData: ChartDataItem[];
  textResults: TextResultItem[];
}) {
  const t = useTranslations("Results");

  const chartConfig = {
    you: { label: t("chart.label_user"), color: "var(--chart-1)" },
    person: { label: t("chart.label_person"), color: "var(--chart-2)" },
  } satisfies ChartConfig;

  const isSmall = typeof window !== "undefined" && window.innerWidth < 400;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <h1 className="font-podkova text-foreground text-2xl font-bold sm:text-3xl lg:text-4xl">
        {t("title")}
      </h1>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <ShareButton />
        <PersonSelect />
      </div>
      <div className="border-border bg-card rounded-lg border shadow-sm">
        <ChartContainer
          className="font-podkova mx-auto aspect-square max-w-full"
          config={chartConfig}
        >
          <ResponsiveContainer width="100%" height="100%" aspect={1}>
            <RadarChart
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={isSmall ? "88%" : "90%"}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent indicator="line" className="bg-card" />
                }
              />
              <PolarGrid stroke="var(--muted-foreground)" />
              <PolarAngleAxis
                dataKey="axis"
                tick={(props) => <CustomTick {...props} />}
              />
              <PolarRadiusAxis
                domain={[-100, 100]}
                stroke="var(--muted-foreground)"
              />
              <ChartLegend
                verticalAlign="bottom"
                align="center"
                layout="horizontal"
                content={<ChartLegendContent className="mb-2 pt-0 sm:mb-10" />}
                wrapperStyle={{ margin: 0, padding: 0 }}
              />
              <Radar
                name={t("chart.label_user")}
                dataKey="you"
                fill="var(--color-you)"
                fillOpacity={0.6}
              />
              <Radar
                name={t("chart.label_person")}
                dataKey="person"
                fill="var(--color-person)"
                fillOpacity={0.5}
              />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
      {textResults.map((res, idx) => (
        <InfoCard
          key={idx}
          title={res.axisShortName}
          subtitle={res.axisName}
          rightSlot={
            <ResultBadge className="font-kelly font-bold">
              {res.rate}
            </ResultBadge>
          }
        >
          <h3 className="text-foreground text-base font-semibold sm:text-lg">
            {res.title}
          </h3>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base">
            {res.description}
          </p>
        </InfoCard>
      ))}
    </div>
  );
}
