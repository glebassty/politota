
export interface NewsItemProps {
  guid: string;
  title: string;
  link: string;
  pubDate: string;
  category: string;
  description: string;
  content: string;
  image: string | null;
  author: string;
  heightImg?: number;
  widthImg?: number;
  ratio: number;
}
