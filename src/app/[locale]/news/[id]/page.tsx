import { HeroSection } from "@/components/cards/HeroSection/HeroSection";
import { NewsContent } from "@/components/cards/NewsContent/NewsContent";
import { fetchNytRssData } from "@/lib/rss/fetchNytRss";
import { fetchRamblerRssData } from "@/lib/rss/fetchRamblerRss";
import { formatNewsBadgeDate } from "@/lib/funcs/formatDate";
import type { NewsItemProps } from "@/types/rss/common";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let items: NewsItemProps[] = [];
  const locale = await getLocale();

  if (locale === "ru") {
    try {
      const data = await fetchRamblerRssData();
      items = data.items;
    } catch (err) {
      console.error("Ошибка при загрузке Rambler RSS:", err);
    }
  } else {
    try {
      const data = await fetchNytRssData();
      items = data.items;
    } catch (err) {
      console.error("Error in NYT RSS:", err);
    }
  }

  const item = items.find((i) => i.guid === id);

  if (!item) return notFound();

  return (
    <div className="flex flex-col gap-5 lg:gap-6 xl:gap-7">
      <HeroSection
        text={item.description}
        title={item.title}
        alt={item.title}
        src={item.image ?? "/images/placeholder.png"}
        badgeProps={{
          time: formatNewsBadgeDate(item.pubDate, locale as "ru" | "en"),
          sourse: item.author,
        }}
      />
      <NewsContent content={item.content || item.description} />
    </div>
  );
}
