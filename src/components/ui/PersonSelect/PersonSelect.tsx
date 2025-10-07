"use client";

import * as Select from "@radix-ui/react-select";
import { useSelectedPersonStore } from "@/stores/selectedPersonStore";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import { PERSONS } from "@/lib/constants/persons";
import { cn } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";

export function PersonSelect() {
  const { selectedPersonId, setSelectedPersonId } = useSelectedPersonStore();

  const locale = useLocale();
  const t = useTranslations("PersonSelect");

  return (
    <Select.Root
      value={selectedPersonId === null ? "none" : selectedPersonId.toString()}
      onValueChange={(val) => {
        setSelectedPersonId(val === "none" ? null : Number(val));
      }}
    >
      <Select.Trigger
        className={cn(
          "font-podkova flex cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5",
          "text-sm font-bold transition-colors",
          "bg-background text-foreground border-border border shadow-sm",
          "hover:bg-background/80 focus:ring-ring focus:ring-2 focus:outline-none",
        )}
      >
        <Select.Value placeholder={t("nobody")} />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>

      <Select.Content
        position="popper"
        className={cn(
          "isolation-isolate z-50 mt-1 overflow-hidden rounded-md border shadow-lg",
          "bg-popover text-popover-foreground border-border",
        )}
      >
        <Select.ScrollUpButton
          className={cn(
            "border-border flex items-center justify-center border-b p-2",
            "bg-background text-foreground hover:bg-background/80",
          )}
        >
          <ChevronUpIcon />
        </Select.ScrollUpButton>

        <Select.Viewport className="font-podkova max-h-64 w-full overflow-y-auto">
          <Select.Item
            value="none"
            className={cn(
              "w-full cursor-pointer px-3 py-2 text-sm",
              "text-muted-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              "focus:outline-none",
            )}
          >
            <Select.ItemText>— {t("nobody")} —</Select.ItemText>
          </Select.Item>

          {PERSONS.map((p) => (
            <Select.Item
              key={p.id}
              value={p.id.toString()}
              className={cn(
                "w-full cursor-pointer px-3 py-2 text-sm",
                "text-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                "focus:outline-none",
              )}
            >
              <Select.ItemText>
                {locale === "ru" ? p.name_ru : p.name_en}
              </Select.ItemText>
            </Select.Item>
          ))}
        </Select.Viewport>

        <Select.ScrollDownButton
          className={cn(
            "border-border flex items-center justify-center border-t p-2",
            "bg-background text-foreground hover:bg-background/80",
          )}
        >
          <ChevronDownIcon />
        </Select.ScrollDownButton>
      </Select.Content>
    </Select.Root>
  );
}
