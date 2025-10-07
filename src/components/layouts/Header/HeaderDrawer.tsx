"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { HamburgerMenuIcon, Cross2Icon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import { useDrawer } from "@/hooks/useDrawer";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { NavLinks } from "./NavLinks";
import { NAVITEMS } from "@/lib/constants/navigation";

export const HeaderDrawer = () => {
  const { isOpen, toggle, close } = useDrawer();

  return (
    <Dialog.Root open={isOpen} onOpenChange={toggle}>
      <Dialog.Trigger asChild>
        <button className="flex cursor-pointer items-center justify-center">
          <HamburgerMenuIcon className="text-foreground h-6 w-6" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "bg-foreground/20 fixed top-0 left-0 h-full",
            "right-0 xl:right-[calc((100vw_-_var(--container-layout))_/_2)]",
            "data-[state=open]:animate-fadeIn data-[state=closed]:animate-fadeOut",
          )}
        />
        <Dialog.Content
          className={cn(
            "border-border border-l-4",
            "bg-background fixed top-0 right-0 h-full px-4",
            "w-fit max-w-[90vw]",
            "xl:right-[calc((100vw_-_var(--container-layout))_/_2)]",
            "data-[state=open]:animate-slideInRight data-[state=closed]:animate-slideOutRight",
          )}
        >
          <div className="flex h-[var(--header-h-sm)] items-center justify-end md:h-[var(--header-h-md)] lg:h-[var(--header-h-lg)]">
            <button
              className="flex cursor-pointer items-center justify-center"
              onClick={close}
            >
              <Cross2Icon className="text-foreground h-6 w-6" />
            </button>
          </div>

          <Dialog.Title asChild>
            <VisuallyHidden>Навигация</VisuallyHidden>
          </Dialog.Title>

          <Dialog.Description />
          <nav className="flex flex-col gap-1 md:gap-3">
            <NavLinks items={NAVITEMS} onClick={close} />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
