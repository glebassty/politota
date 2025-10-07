import "@/styles/globals.css";

import { type ReactNode } from "react";
import { playfair, roboto, kelly, podkova } from "@/styles/fonts/fonts";
import { getLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/ui/Theme/ThemeProvider";

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();
  const dir = ["ar", "he", "fa", "ur"].includes(locale) ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${roboto.variable} ${playfair.variable} ${kelly.variable} ${podkova.variable}`}
    >
      <body className="bg-background min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
