import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ToastProvider } from "@/components/ui/Toast/Toast";
import { Footer } from "@/components/layouts/Footer/Footer";
import { Header } from "@/components/layouts/Header/Header";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type MetadataProps = {
  params: Promise<{ locale?: Locale }>;
};

export async function generateMetadata({
  params,
}: Readonly<MetadataProps>): Promise<Metadata> {
  const { locale: maybeLocale } = await params;
  const locale = maybeLocale ?? routing.defaultLocale;
  if (!routing.locales.includes(locale)) return {};

  const t = await getTranslations({ locale, namespace: "LocaleLayout" });

  const ogLocale = locale === "ru" ? "ru_RU" : "en_US";

  return {
    title: t("title"),
    description: t("description"),
    icons: [{ rel: "icon", url: "/favicon.ico" }],
    metadataBase: new URL("https://politota.vercel.app/"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ru: "/ru",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `https://politota.vercel.app/${locale}`,
      siteName: "Politota",
      locale: ogLocale,
      type: "website",
    },
    other: {
      language: locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale?: Locale }>;
}) {
  const { locale: maybeLocale } = await params;
  const locale = maybeLocale ?? routing.defaultLocale;
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="max-w-layout mx-auto flex min-h-screen flex-col gap-5 px-4 lg:gap-6 xl:gap-7">
        <Header />
        <ToastProvider>
          <main className="flex flex-grow justify-center">{children}</main>
        </ToastProvider>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
