import type { Axis } from "@/types/quiz";
import { ResultBadge } from "@/app/[locale]/results/_components/ResultBadge";
import { useLocale } from "next-intl";
import { InfoCard } from "../InfoCard/InfoCard";

interface AxisCardProps {
  axis: Axis;
  rate?: string;
  title?: string;
  variant?: "about" | "results";
}

export function AxisCard({
  axis,
  rate,
  title,
  variant = "about",
}: AxisCardProps) {
  const locale = useLocale();

  const shortName = locale === "ru" ? axis.shortName_ru : axis.shortName_en;
  const name = locale === "ru" ? axis.name_ru : axis.name_en;
  const description =
    locale === "ru" ? axis.description_ru : axis.description_en;

  return (
    <InfoCard
      title={shortName}
      subtitle={name}
      rightSlot={
        variant === "results" && rate ? (
          <ResultBadge className="font-kelly font-bold">{rate}</ResultBadge>
        ) : null
      }
    >
      {variant === "results" && title && (
        <h3 className="text-foreground text-base font-semibold sm:text-lg">
          {title}
        </h3>
      )}
      <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base">
        {description}
      </p>
    </InfoCard>
  );
}
