"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { Badge, type BadgeProps } from "@/components/ui/Badge/Badge";
import { GradientBackground } from "@/components/ui/GradientBackground/GradientBackground";
import { useState } from "react";
import { Skeleton } from "@/components/ui/Skeleton/Skeleton";

export type HeroSectionProps = {
  id?: string;
  text: string;
  title: string;
  badgeProps: BadgeProps;
  src: string;
  alt: string;
  ratio?: number;
  widthImg?: number;
  heightImg?: number;
} & React.HTMLAttributes<HTMLDivElement>;

export const HeroSection = ({
  title,
  text,
  className,
  badgeProps,
  src = "/images/placeholder.png",
  alt = "Image",
  ratio = 16 / 9,
  widthImg = 800,
  heightImg = 450,
  ...props
}: HeroSectionProps) => {
  const [loaded, setLoaded] = useState(false);
  console.log(ratio, widthImg, heightImg);
  return (
    <div
      className={cn("flex w-full flex-col gap-4 sm:gap-6", className)}
      {...props}
    >
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-12 md:col-span-9">
          <AspectRatio
            ratio={3 / 2}
            className="relative overflow-hidden rounded-lg"
          >
            {!loaded && <Skeleton className="absolute inset-0" />}

            <Image
              src={src}
              alt={alt}
              fill
              className={cn(
                "object-cover transition-opacity duration-500",
                loaded ? "opacity-100" : "opacity-0",
              )}
              priority
              sizes="(max-width: 400px) 100vw, (max-width: 800px) 50vw, 33vw"
              onLoad={() => setLoaded(true)}
            />

            <GradientBackground className="to-b dark:to-background/80 to-foreground/80 absolute inset-0 z-10 bg-linear-to-b from-transparent" />
            <div className="text-background dark:text-foreground absolute bottom-0 left-0 flex flex-col gap-2 p-3 sm:p-8 lg:gap-4">
              <h3 className="font-playfair z-11 text-base font-bold md:text-2xl lg:max-w-md lg:text-3xl xl:line-clamp-3 xl:break-words">
                {title}
              </h3>
              <Badge
                className="z-11"
                time={badgeProps.time}
                sourse={badgeProps.sourse}
              />
            </div>
          </AspectRatio>
        </div>
        <p className="font-playfair text-md text-muted-foreground hidden font-normal md:col-span-3 md:block lg:text-xl">
          {text}
        </p>
      </div>
    </div>
  );
};
