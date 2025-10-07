import { type NytRssDataProps, type NytRssItemRaw } from "@/types/rss/nyt";
import type { NewsItemProps } from "@/types/rss/common";
import { generateId } from "../funcs/generateId";
import { safeFetchRss } from "./safeFetchRss";
import { extractAuthorName } from "./extractAuthorName";

export async function fetchNytRssData() {
  const rssUrl = "https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml";

  return safeFetchRss<NewsItemProps>(rssUrl, (xml) => {
    const result = xml as NytRssDataProps;

    const rawItems = result.rss.channel.item;
    const normalizedItems = Array.isArray(rawItems) ? rawItems : [rawItems];

    return normalizedItems.map((item: NytRssItemRaw) => {
      const rawGuid =
        typeof item.guid === "object" ? item.guid._ : (item.guid ?? "");

      return {
        guid: generateId(rawGuid),
        title: item.title ?? "",
        link: item.link ?? "",
        pubDate: item.pubDate ?? "",
        category: Array.isArray(item.category)
          ? item.category.join(", ")
          : (item.category ?? ""),
        description: item.description ?? "",
        content: item.content ?? item["content:encoded"] ?? "",
        image: item["media:content"]?.url ?? null,
        author: extractAuthorName(item["dc:creator"]),
        heightImg: item["media:content"]?.height
          ? Number(item["media:content"].height)
          : undefined,
        widthImg: item["media:content"]?.width
          ? Number(item["media:content"].width)
          : undefined,
        ratio:
          item["media:content"]?.width && item["media:content"]?.height
            ? Number(item["media:content"].width) /
              Number(item["media:content"].height)
            : 16 / 9,
      };
    });
  });
}
