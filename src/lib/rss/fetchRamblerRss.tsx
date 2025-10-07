import {
  type RamblerRssDataProps,
  type RamblerRssItemRaw,
} from "@/types/rss/rambler";
import type { NewsItemProps } from "@/types/rss/common";
import { safeFetchRss } from "./safeFetchRss";

export async function fetchRamblerRssData() {
  const rssUrl = "https://news.rambler.ru/rss/head/";

  return safeFetchRss<NewsItemProps>(rssUrl, (xml) => {
    const result = xml as RamblerRssDataProps;

    const allowedCategories = ["В мире", "Политика"];

    const rawItems = result.rss.channel.item.filter(
      (item) => item.category && allowedCategories.includes(item.category),
    );

    return rawItems.map((item: RamblerRssItemRaw) => ({
      guid: typeof item.guid === "object" ? item.guid._ : (item.guid ?? ""),
      title: item.title ?? "",
      link: item.link ?? "",
      pubDate: item.pubDate ?? "",
      category: item.category ?? "",
      description: item.description ?? "",
      content: item.content ?? item["content:encoded"] ?? "",
      image: item.enclosure?.url ?? null,
      author: item.author ?? "Неизвестен",
      heightImg: Number(item.enclosure?.height),
      widthImg: Number(item.enclosure?.width),
      ratio:
        item.enclosure?.width && item.enclosure?.height
          ? Number(item.enclosure.width) / Number(item.enclosure.height)
          : 16 / 9,
    }));
  });
}
