import { InfoCard } from "@/components/cards/InfoCard/InfoCard";
import { cn } from "@/lib/utils";

interface NewsContentProps {
  content: string;
  className?: string;
}

export function NewsContent({ content, className }: NewsContentProps) {
  const formatContent = (text: string) => {
    const cleanText = text
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .trim();

    const paragraphs = cleanText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    if (paragraphs.length === 1 && paragraphs[0]?.includes("\n")) {
      return paragraphs[0]
        .split("\n")
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
    }

    return paragraphs;
  };

  const paragraphs = formatContent(content);

  return (
    <InfoCard className={cn("mx-auto max-w-4xl", className)}>
      <div className="space-y-4">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="font-roboto text-foreground text-sm leading-relaxed sm:text-base lg:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </InfoCard>
  );
}
