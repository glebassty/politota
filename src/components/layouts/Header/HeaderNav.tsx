"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { NavLinks } from "./NavLinks";
import { NAVITEMS } from "@/lib/constants/navigation";

export const HeaderNav = () => {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List className="flex gap-1 md:gap-3">
        <NavLinks items={NAVITEMS.filter((i) => i.inHeader)} />
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
};
