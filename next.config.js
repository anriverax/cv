/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, "src/styles")]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    domains: ["wedding.innovacoresv.com"]
  }
};

module.exports = nextConfig;
