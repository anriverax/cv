const createNextIntlPlugin = require("next-intl/plugin");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "wedding.innovacoresv.com", pathname: "/images/**", search: "" }
    ]
  }
};

module.exports = createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
