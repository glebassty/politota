import "./src/env.js";

import createNextIntlPlugin from "next-intl/plugin";

/** @type {import("next").NextConfig} */
const baseConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "news.store.rambler.ru",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "static01.nyt.com",
        pathname: "/**",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(baseConfig);
