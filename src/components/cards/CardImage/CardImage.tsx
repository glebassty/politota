"use client";

import { Badge, type BadgeProps } from "@/components/ui/Badge/Badge";
import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import { truncateWords } from "@/lib/funcs/truncateWords";
import { cn } from "@/lib/utils";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { useState } from "react";

export type CardImageProps = {
  src: string;
  alt: string;
  title: string;
  badgeProps: BadgeProps;
} & React.HTMLAttributes<HTMLDivElement>;

export const CardImage = ({
  className,
  src,
  alt,
  title,
  badgeProps,
  ...props
}: CardImageProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("flex h-full flex-col justify-between", className)}>
      <div>
        <AspectRatio
          ratio={3 / 2}
          className="relative mb-2 overflow-hidden rounded-lg sm:mb-3"
          {...props}
        >
          {!loaded && (
            <Skeleton className="absolute inset-0 transition-opacity duration-300" />
          )}

          <Image
            src={src}
            alt={alt}
            fill
            className={cn(
              "object-cover transition-opacity duration-500",
              loaded ? "opacity-100" : "opacity-0",
            )}
            sizes="(max-width: 100px) 100vw, (max-width: 200px) 50vw, 33vw"
            onLoad={() => setLoaded(true)}
          />
        </AspectRatio>

        <h3 className="font-playfair md:text-md text-foreground mb-4 text-base font-bold break-words hyphens-auto sm:mb-6 lg:text-xl">
          {truncateWords(title, 3)}
        </h3>
      </div>

      <Badge
        className="text-muted-foreground"
        time={badgeProps.time}
        sourse={badgeProps.sourse}
      />
    </div>
  );
};
