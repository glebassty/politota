"use client";

import * as React from "react";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";
import { useTheme } from "./ThemeProvider";
import { Button } from "../Button/Button";

export function ThemeToggle() {
  const { resolved, toggle } = useTheme();

  return (
    <Button
      onClick={toggle}
      variant="outlined"
      className="flex h-5 w-5 items-center justify-center !p-1"
    >
      {resolved === "dark" ? (
        <SunIcon className="text-foreground h-5 w-5" />
      ) : (
        <MoonIcon className="text-foreground h-5 w-5" />
      )}
    </Button>
  );
}
