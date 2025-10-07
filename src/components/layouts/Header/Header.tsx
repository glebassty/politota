"use client";

import { Logo } from "@/components/ui/Logo/Logo";
import { HeaderNav } from "./HeaderNav";
import { HeaderDrawer } from "./HeaderDrawer";
import { LocaleSwitcher } from "@/components/ui/LocalSwitcher/LocalSwitcher";
import { ThemeToggle } from "@/components/ui/Theme/ThemeToggle";

export const Header = () => {
  return (
    <header className="border-border grid h-[var(--header-h-sm)] grid-cols-12 items-center border-b-4 py-4 md:h-[var(--header-h-md)] lg:h-[var(--header-h-lg)]">
      <div className="col-span-6 sm:col-span-6 md:col-span-4">
        <HeaderNav />
      </div>

      <div className="col-span-2 hidden justify-center sm:hidden md:col-span-4 md:flex">
        <Logo />
      </div>

      <div className="col-span-6 flex items-center justify-end gap-4 sm:col-span-6 md:col-span-4">
        <LocaleSwitcher />
        <ThemeToggle />
        <HeaderDrawer />
      </div>
    </header>
  );
};
