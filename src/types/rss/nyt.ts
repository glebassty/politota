export interface NytRssDataProps {
  rss: {
    channel: {
      title: string;
      link: string;
      description: string;
      language: string;
      copyright: string;
      lastBuildDate: string;
      pubDate: string;
      image?: {
        title: string;
        url: string;
        link: string;
      };
      item: NytRssItemRaw[] | NytRssItemRaw;
    };
  };
}

export interface NytRssItemRaw {
  guid?: string | { _: string; isPermaLink?: string };
  title?: string;
  link?: string;
  description?: string;
  pubDate?: string;
  category?: string | string[];
  "dc:creator"?: string;
  "media:content"?: {
    url: string;
    medium?: string;
    height?: string;
    width?: string;
  };
  "media:credit"?: string;
  "media:description"?: string;
  content?: string;
  "content:encoded"?: string;
}
