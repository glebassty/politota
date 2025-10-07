export type RamblerRssItemRaw = {
  guid: { _: string } | string;
  title?: string;
  link?: string;
  pdalink?: string;
  pubDate?: string;
  category?: string;
  description?: string;
  content?: string;
  "content:encoded"?: string;
   enclosure?: {
    url?: string;
    width?: string | number;
    height?: string | number;
  };
  author?: string;
};

export type RamblerRssDataProps = {
  rss: {
    channel: {
      item: RamblerRssItemRaw[];
      image: {
        title?: string;
        link?: string;
      };
    };
  };
};

