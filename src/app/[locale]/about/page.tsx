"use client";

import { useTranslations } from "next-intl";
import { AxisCard } from "@/components/cards/AxisCard/AxisCard";
import { AXIS } from "@/lib/constants/axis";
import { InfoCard } from "@/components/cards/InfoCard/InfoCard";

export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <InfoCard
        title={t("warning.title")}
        hideSeparator
        className="bg-destructive text-destructive-foreground"
      >
        <p className="mt-2 text-sm leading-relaxed sm:text-base">
          {t("warning.text")}
        </p>
      </InfoCard>

      <InfoCard title={t("about.title")}>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed sm:text-base">
          {t("about.text")}
        </p>
      </InfoCard>
      <section className="space-y-6">
        {AXIS.map((axis) => (
          <AxisCard key={axis.id} axis={axis} />
        ))}
      </section>
    </div>
  );
}
