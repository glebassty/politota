"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface NavLink {
  labelKey: string;
  href: string;
}

export const NavLinks = ({
  items,
  onClick,
}: {
  items: NavLink[];
  onClick?: () => void;
}) => {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations();

  const segments = pathname.split("/").filter(Boolean);
  const withoutLocale =
    segments.length > 0 && segments[0] === locale
      ? "/" + segments.slice(1).join("/")
      : pathname;

  return (
    <>
      {items.map((tab) => {
        const isActive =
          tab.href === "/"
            ? withoutLocale === "/"
            : withoutLocale.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={`/${locale}${tab.href}`}
            onClick={onClick}
            className={cn(
              "font-podkova text-foreground relative px-2 py-1 text-sm font-bold",
              "after:bg-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full",
              "after:origin-left after:scale-x-0 after:transition-transform after:duration-600",
              "hover:after:scale-x-100 focus:after:scale-x-100",
              isActive ? "text-foreground after:scale-x-100" : "",
            )}
          >
            {t(tab.labelKey)}
          </Link>
        );
      })}
    </>
  );
};
