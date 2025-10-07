"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import "flag-icons/css/flag-icons.min.css";

export const LocaleSwitcher = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const changeLocale = (newLocale: string) => {
    if (newLocale === locale) return;
    router.push(`/${newLocale}${pathname.replace(/^\/[a-z]{2}/, "")}`);
  };

  const locales = [
    { code: "ru", flagClass: "fi fi-ru", label: "Русский" },
    { code: "en", flagClass: "fi fi-us", label: "English" },
  ];

  return (
    <div className="flex items-center gap-2">
      {locales.map(({ code, flagClass, label }) => (
        <button
          key={code}
          onClick={() => changeLocale(code)}
          aria-label={label}
          className={cn(
            "focus-visible:ring-ring ring-offset-background relative h-5 w-7 cursor-pointer overflow-hidden rounded-md border transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none md:h-6 md:w-8",
            locale === code
              ? "border-foreground bg-foreground/10 shadow-sm"
              : "border-border bg-card hover:border-foreground/50 hover:bg-accent hover:shadow-sm",
          )}
        >
          <span
            className={cn(
              "fi",
              flagClass,
              "flex h-full w-full items-center justify-center",
            )}
            style={{
              fontSize: "2rem",
              transform: "scale(1.2)",
              display: "block",
              width: "100%",
              height: "100%",
            }}
          />
        </button>
      ))}
    </div>
  );
};
