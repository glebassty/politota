"use client";

import Link from "next/link";
import {
  HeroSection,
  type HeroSectionProps,
} from "@/components/cards/HeroSection/HeroSection";
import {
  CardImage,
  type CardImageProps,
} from "@/components/cards/CardImage/CardImage";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useLocale, useTranslations } from "next-intl";

interface NewsViewProps {
  heroSection: HeroSectionProps;
  newsCards: CardImageProps[];
  page: number;
  totalPages: number;
}

export function NewsView({
  heroSection,
  newsCards,
  page,
  totalPages,
}: NewsViewProps) {
  const locale = useLocale();
  const t = useTranslations("News");
  return (
    <div className="flex flex-col gap-5 lg:gap-6 xl:gap-7">
      <div>
        <h2 className="font-podkova text-foreground mb-4 text-2xl font-bold sm:mb-6 lg:text-4xl">
          {t("headers.title")}
        </h2>
        <Link href={`/news/${heroSection.id}`}>
          <HeroSection {...heroSection} />
        </Link>
      </div>

      <div>
        <h2 className="font-podkova text-foreground mb-4 text-2xl font-bold sm:mb-6 lg:text-4xl">
          {t("headers.subtitle")}
        </h2>
        <div className="grid grid-cols-2 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {newsCards.map((card) => (
            <Link key={card.id} href={`/news/${card.id}`}>
              <CardImage {...card} />
            </Link>
          ))}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          basePath={`/${locale}/news/page`}
        />
      </div>
    </div>
  );
}
