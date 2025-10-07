import { fetchRamblerRssData } from "@/lib/rss/fetchRamblerRss";
import { fetchNytRssData } from "@/lib/rss/fetchNytRss";
import { getLocale } from "next-intl/server";
import { paginateNews } from "@/lib/funcs/paginateNews";
import { formatNewsBadgeDate } from "@/lib/funcs/formatDate";
import { NewsView } from "../../NewsView";
import { notFound } from "next/navigation";
import type { NewsItemProps } from "@/types/rss/common";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const convertPage = Number(page ?? "1");
  const perPage = 9;

  const locale = await getLocale();

  let items: NewsItemProps[] = [];
  if (locale === "ru") {
    const data = await fetchRamblerRssData();
    items = data.items;
  } else {
    const data = await fetchNytRssData();
    items = data.items;
  }

  const { items: pagedItems, totalPages } = paginateNews(
    items,
    convertPage,
    perPage,
  );
  if (convertPage > totalPages || convertPage < 1) {
    return notFound();
  }

  const [first, ...rest] = pagedItems;

  if (!first) return notFound();

  return (
    <NewsView
      heroSection={{
        id: first.guid,
        widthImg: first.widthImg,
        heightImg: first.heightImg,
        title: first.title,
        text: first.description,
        src: first.image ?? "/images/placeholder.png",
        alt: first.title,
        ratio: first.ratio,
        badgeProps: {
          time: formatNewsBadgeDate(first.pubDate, locale as "ru" | "en"),
          sourse: first.author,
        },
      }}
      newsCards={rest.map((item) => ({
        id: item.guid,
        src: item.image ?? "/images/placeholder.png",
        alt: item.title,
        title: item.title,
        badgeProps: {
          time: formatNewsBadgeDate(item.pubDate, locale as "ru" | "en"),
          sourse: item.author,
        },
      }))}
      page={convertPage}
      totalPages={totalPages}
    />
  );
}
